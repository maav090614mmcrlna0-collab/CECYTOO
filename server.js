require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const {
  registrarUsuarioBD,
  validarAccesoPorFolio,
  obtenerCategoriasBD,
  obtenerActualizacionesLeyBD,
  guardarFavoritoBD,
  guardarEvaluacionBD,
  obtenerResumenAdminBD,
  modificarCategoriaBD
} = require('./base de datos/apps');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname)));

function sanitizarTexto(texto) {
  if (typeof texto !== 'string') return '';
  return texto.replace(/[<>]/g, '').trim();
}

app.post('/api/registro', async (req, res) => {
  const nombre = sanitizarTexto(req.body.nombre);
  const correo = sanitizarTexto(req.body.correo);
  const edad = parseInt(req.body.edad, 10);
  const automovil = sanitizarTexto(req.body.automovil) || 'No especificado';
  const placasCarro = sanitizarTexto(req.body.placas_carro) || 'Sin placa';

  if (!nombre || nombre.length < 3 || !correo || Number.isNaN(edad) || edad < 18) {
    return res.status(400).json({
      estatus: 'error',
      mensaje: 'Datos inválidos o edad menor a 18 años.'
    });
  }

  const resultado = await registrarUsuarioBD({
    nombre,
    correo,
    edad,
    automovil,
    placas_carro: placasCarro
  });

  if (!resultado.ok) {
    return res.status(500).json({
      estatus: 'error',
      mensaje: resultado.error || 'No se pudo registrar el usuario.'
    });
  }

  return res.json({
    estatus: 'success',
    mensaje: 'Registro completado con éxito',
    folio: resultado.folio,
    usuario: resultado.usuario
  });
});

app.post('/api/login', async (req, res) => {
  const folio = sanitizarTexto(req.body.folio).toUpperCase();
  const contrasena = sanitizarTexto(req.body.contrasena || '');

  if (!folio) {
    return res.status(400).json({
      estatus: 'error',
      mensaje: 'Ingresa un folio.'
    });
  }

  const resultado = await validarAccesoPorFolio(folio, contrasena);
  if (!resultado.ok) {
    return res.status(401).json({
      estatus: 'error',
      mensaje: resultado.mensaje || 'Acceso denegado.'
    });
  }

  return res.json({
    estatus: 'success',
    usuario: resultado.usuario
  });
});

app.get('/api/categorias', async (req, res) => {
  const categoriasBD = await obtenerCategoriasBD();
  if (categoriasBD && categoriasBD.length > 0) {
    return res.json({
      estatus: 'success',
      datos: categoriasBD
    });
  }

  return res.sendFile(path.join(__dirname, 'reglamentos.json'));
});

app.get('/api/actualizaciones_ley', async (req, res) => {
  const leyes = await obtenerActualizacionesLeyBD();
  return res.json({
    estatus: 'success',
    datos: leyes
  });
});

app.post('/api/favoritos', async (req, res) => {
  const folioUsuario = sanitizarTexto(req.body.folio_usuario).toUpperCase() || 'INVITADO';
  const categoriaId = parseInt(req.body.categoria_id, 10);

  if (Number.isNaN(categoriaId)) {
    return res.status(400).json({
      estatus: 'error',
      mensaje: 'categoria_id inválido.'
    });
  }

  const resultado = await guardarFavoritoBD(folioUsuario, categoriaId);
  return res.json({
    estatus: 'success',
    favorito: resultado.favorito
  });
});

app.post('/api/evaluaciones', async (req, res) => {
  const folioUsuario = sanitizarTexto(req.body.folio_usuario).toUpperCase() || 'INVITADO';
  const puntaje = parseInt(req.body.puntaje, 10) || 0;
  const totalPreguntas = parseInt(req.body.total_preguntas, 10) || 5;
  const retroalimentacion = sanitizarTexto(req.body.retroalimentacion) || '';

  const evaluacion = await guardarEvaluacionBD({
    folio_usuario: folioUsuario,
    puntaje,
    total_preguntas: totalPreguntas,
    retroalimentacion
  });

  return res.json({
    estatus: 'success',
    evaluacion
  });
});

app.get('/api/admin/resumen', async (req, res) => {
  const resumen = await obtenerResumenAdminBD();
  return res.json({
    estatus: 'success',
    ...resumen
  });
});

app.put('/api/admin/categorias/:id', async (req, res) => {
  const idCategoria = parseInt(req.params.id, 10);
  const multa = sanitizarTexto(req.body.multa);
  const descripcion = sanitizarTexto(req.body.descripcion);

  if (Number.isNaN(idCategoria) || !multa) {
    return res.status(400).json({
      estatus: 'error',
      mensaje: 'Datos incompletos para modificar.'
    });
  }

  const resultado = await modificarCategoriaBD(idCategoria, { multa, descripcion });
  if (!resultado.ok) {
    return res.status(500).json({
      estatus: 'error',
      mensaje: resultado.error || 'Error al actualizar categoría.'
    });
  }

  return res.json({
    estatus: 'success',
    categoria: resultado.categoria
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor CECyTo Vial corriendo en http://localhost:${PORT}`);
});