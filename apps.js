const { createClient } = require('@supabase/supabase-js');

const supabaseUrl ='https://qavkpqnwzkirgrzuoaxf.supabase.co';
const supabaseKey = 'sb_publishable_aeEAmomfdC_Yg9EZ79_MCA_jHZgJa2O';
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

const usuariosRespaldo = [];
const evaluacionesRespaldo = [];
const favoritosRespaldo = [];

function limpiarTexto(valor) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[<>]/g, '').trim();
}

function crearFolioAleatorio(longitud = 5) {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let folio = '';
  for (let i = 0; i < longitud; i++) {
    folio += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  return folio;
}

async function registrarUsuarioBD({ nombre, correo, edad, automovil, placas_carro }) {
  const folio = crearFolioAleatorio(5);
  const nuevoUsuario = {
    folio,
    nombre: limpiarTexto(nombre),
    correo: limpiarTexto(correo),
    edad: parseInt(edad, 10),
    automovil: limpiarTexto(automovil) || 'No especificado',
    placas_carro: limpiarTexto(placas_carro) || 'Sin placa',
    rol: 'usuario'
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('usuarios')
      .insert([nuevoUsuario])
      .select()
      .single();

    if (error) {
      return { ok: false, error: `Error al guardar en Supabase (usuarios): ${error.message}` };
    }
    return { ok: true, folio: data.folio, usuario: data };
  }

  usuariosRespaldo.push(nuevoUsuario);
  return { ok: true, folio, usuario: nuevoUsuario, aviso: 'Guardado en memoria local (sin conexión activa a Supabase).' };
}

async function validarAccesoPorFolio(folioInput, contrasenaInput = '') {
  const folio = limpiarTexto(folioInput).toUpperCase();
  const contrasena = limpiarTexto(contrasenaInput);

  if (supabase) {
    const { data: adminData } = await supabase
      .from('administradores')
      .select('*')
      .eq('folio', folio)
      .maybeSingle();

    if (adminData) {
      if (!contrasena || adminData.contrasena !== contrasena) {
        return { ok: false, mensaje: 'Contraseña de administrador incorrecta.' };
      }
      return {
        ok: true,
        usuario: {
          folio: adminData.folio,
          nombre: adminData.nombre,
          correo: adminData.correo,
          rol: 'admin'
        }
      };
    }

    const { data: userData } = await supabase
      .from('usuarios')
      .select('*')
      .eq('folio', folio)
      .maybeSingle();

    if (userData) {
      return { ok: true, usuario: userData };
    }

    return { ok: false, mensaje: 'Folio no encontrado en la base de datos.' };
  }

  const local = usuariosRespaldo.find(u => u.folio === folio);
  if (local) {
    return { ok: true, usuario: local };
  }

  return {
    ok: true,
    usuario: {
      folio,
      nombre: `Usuario ${folio}`,
      placas_carro: 'Sin placa',
      rol: 'usuario'
    }
  };
}

async function obtenerCategoriasBD() {
  if (supabase) {
    const { data, error } = await supabase
      .from('categorías')
      .select('*')
      .order('id', { ascending: true });

    if (!error && data && data.length > 0) {
      return data;
    }
  }
  return null;
}

async function obtenerActualizacionesLeyBD() {
  if (supabase) {
    const { data, error } = await supabase
      .from('actualizaciones_ley')
      .select('*')
      .order('id', { ascending: true });

    if (!error && data && data.length > 0) {
      return data;
    }
  }
  return [];
}

async function guardarFavoritoBD(folioUsuario, categoriaId) {
  const folio = limpiarTexto(folioUsuario).toUpperCase() || 'INVITADO';
  const catId = parseInt(categoriaId, 10);

  if (supabase) {
    const { data, error } = await supabase
      .from('favoritos')
      .insert([{ folio_usuario: folio, categoria_id: catId }])
      .select()
      .maybeSingle();

    if (!error) {
      return { ok: true, favorito: data || { folio_usuario: folio, categoria_id: catId } };
    }
  }

  favoritosRespaldo.push({ folio_usuario: folio, categoria_id: catId });
  return { ok: true, favorito: { folio_usuario: folio, categoria_id: catId } };
}

async function guardarEvaluacionBD({ folio_usuario, puntaje, total_preguntas, retroalimentacion }) {
  const folio = limpiarTexto(folio_usuario).toUpperCase() || 'INVITADO';
  const pts = parseInt(puntaje, 10) || 0;
  const total = parseInt(total_preguntas, 10) || 5;
  const porcentaje = Number(((pts / total) * 100).toFixed(2));
  const registro = {
    folio_usuario: folio,
    puntaje: pts,
    total_preguntas: total,
    porcentaje,
    retroalimentacion: limpiarTexto(retroalimentacion)
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('evaluaciones')
      .insert([registro])
      .select()
      .single();

    if (!error && data) {
      return data;
    }
  }

  evaluacionesRespaldo.push({ ...registro, fecha_evaluacion: new Date().toISOString() });
  return registro;
}

async function obtenerResumenAdminBD() {
  if (supabase) {
    const [
      { data: usuarios },
      { data: administradores },
      { data: evaluaciones },
      { data: categorias },
      { data: actualizaciones_ley },
      { data: favoritos }
    ] = await Promise.all([
      supabase.from('usuarios').select('*').order('id', { ascending: true }),
      supabase.from('administradores').select('id, folio, nombre, correo, rol, creado_en').order('id', { ascending: true }),
      supabase.from('evaluaciones').select('*').order('id', { ascending: false }),
      supabase.from('categorías').select('*').order('id', { ascending: true }),
      supabase.from('actualizaciones_ley').select('*').order('id', { ascending: true }),
      supabase.from('favoritos').select('*').order('id', { ascending: false })
    ]);

    return {
      usuarios: usuarios || [],
      administradores: administradores || [],
      evaluaciones: evaluaciones || [],
      categorias: categorias || [],
      actualizaciones_ley: actualizaciones_ley || [],
      favoritos: favoritos || []
    };
  }

  return {
    usuarios: usuariosRespaldo,
    administradores: [],
    evaluaciones: evaluacionesRespaldo,
    categorias: [],
    actualizaciones_ley: [],
    favoritos: favoritosRespaldo
  };
}

async function modificarCategoriaBD(idCategoria, { multa, descripcion }) {
  const id = parseInt(idCategoria, 10);
  const cambios = {};
  if (limpiarTexto(multa)) cambios.multa = limpiarTexto(multa);
  if (limpiarTexto(descripcion)) cambios.descripcion = limpiarTexto(descripcion);

  if (supabase) {
    const { data, error } = await supabase
      .from('categorías')
      .update(cambios)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true, categoria: data };
  }

  return { ok: true, categoria: { id, ...cambios } };
}

module.exports = {
  registrarUsuarioBD,
  validarAccesoPorFolio,
  obtenerCategoriasBD,
  obtenerActualizacionesLeyBD,
  guardarFavoritoBD,
  guardarEvaluacionBD,
  obtenerResumenAdminBD,
  modificarCategoriaBD
};