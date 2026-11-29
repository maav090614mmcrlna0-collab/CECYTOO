const SUPABASE_URL_DIRECTA = "https://qavkpqnwzkirgrzuoaxf.supabase.co";
const SUPABASE_ANON_KEY_DIRECTA = "sb_publishable_aeEAmomfdC_Yg9EZ79_MCA_jHZgJa2O";

const supabaseCliente = (
  window.supabase &&
  SUPABASE_URL_DIRECTA.startsWith("https://") &&
  !SUPABASE_URL_DIRECTA.includes("PEGA_AQUI") &&
  SUPABASE_ANON_KEY_DIRECTA.length > 20
) ? window.supabase.createClient(SUPABASE_URL_DIRECTA, SUPABASE_ANON_KEY_DIRECTA) : null;

const CATEGORIAS_RESPALDO = [
  {
    id: 1,
    categoria: "Exceso de velocidad",
    articulo: "Art. 45",
    descripcion: "Exceder los límites de velocidad permitidos en vías primarias, calles locales o zonas escolares de Villa Victoria.",
    multa: "10 a 20 UMA",
    icono: "bi-speedometer2",
    imagen: "poli.jpeg",
    imagen_extra: "mal.jpeg",
    fundamento: "Secretaría de Seguridad del Estado de México (reforma localizada del 10 de noviembre de 2025) y Bando Municipal 2026 de Villa Victoria (promulgado el 5 de febrero de 2026).",
    obligaciones_y_norma: "Conductores de automóviles y motociclistas deben respetar los límites de velocidad en zonas escolares (20 a 30 km/h), zonas habitacionales (40 km/h) y vialidades con presencia de peatones, ciclistas y transporte público.",
    prevencion: "Reduce la velocidad en zonas escolares y tramos con neblina, lluvia o curvas; mantén distancia de seguridad para prevenir accidentes.",
    incidentes_historicos: 145
  },
  {
    id: 2,
    categoria: "Uso del celular al volante",
    articulo: "Art. 132",
    descripcion: "Utilizar, sostener o manipular el teléfono celular mientras el vehículo está en movimiento.",
    multa: "30 a 35 UMA",
    icono: "bi-phone-vibrate",
    imagen: "mal.jpeg",
    imagen_extra: "cecyto_policia.jpg",
    fundamento: "Disposiciones de seguridad vial de la Secretaría de Seguridad del Estado de México y ordenamiento vial del Bando Municipal 2026 de Villa Victoria.",
    obligaciones_y_norma: "Conductores deben evitar distracciones durante la conducción y no usar el teléfono celular mientras el vehículo está en movimiento; también se recomienda a los peatones evitar usarlo al cruzar.",
    prevencion: "Evita distracciones al volante, detente en un lugar seguro antes de usar el teléfono y mantén la atención en el entorno.",
    incidentes_historicos: 98
  },
  {
    id: 3,
    categoria: "Alcoholímetro",
    articulo: "Art. 88",
    descripcion: "Conducir bajo los efectos del alcohol o sustancias que comprometan la seguridad vial y la convivencia.",
    multa: "Arresto administrativo de 24 a 36 hrs y sanción vial",
    icono: "bi-shield-exclamation",
    imagen: "mal.jpeg",
    imagen_extra: "poli.jpeg",
    fundamento: "Acciones de prevención de accidentes y vigilancia vial de la Secretaría de Seguridad del Estado de México junto con el Bando Municipal 2026 de Villa Victoria.",
    obligaciones_y_norma: "Es obligación de los conductores mantener condiciones óptimas para una conducción segura y acatar las medidas de prevención vial y seguridad ciudadana.",
    prevencion: "Si consumes alcohol o alguna sustancia, no conduzcas; planea tu regreso con anticipación para proteger tu vida y la de los demás.",
    incidentes_historicos: 64
  },
  {
    id: 4,
    categoria: "Uso de cinturón",
    articulo: "Art. 110",
    descripcion: "No utilizar correctamente el cinturón de seguridad el conductor o los ocupantes del vehículo.",
    multa: "5 a 10 UMA",
    icono: "bi-person-workspace",
    imagen: "cinturon.jpeg",
    imagen_extra: "mal.jpeg",
    fundamento: "Principales disposiciones de seguridad vial de la Secretaría de Seguridad del Estado de México y políticas de protección en Villa Victoria.",
    obligaciones_y_norma: "Los conductores de automóviles deben utilizar el cinturón de seguridad y procurar que los ocupantes viajen protegidos en todo trayecto.",
    prevencion: "Abróchate el cinturón antes de encender el vehículo y verifica que todos los pasajeros hagan lo mismo en recorridos cortos y largos.",
    incidentes_historicos: 82
  },
  {
    id: 5,
    categoria: "Infracción de estacionamiento",
    articulo: "Art. 94",
    descripcion: "Estacionarse en lugares prohibidos, obstruir cruces peatonales, banquetas o áreas de circulación en Villa Victoria.",
    multa: "10 a 15 UMA y posible arrastre con grúa",
    icono: "bi-p-circle",
    imagen: "poli.jpeg",
    imagen_extra: "mal.jpeg",
    fundamento: "Bando Municipal 2026 de Villa Victoria (organización de la circulación, ordenamiento vial y carga y descarga) y normatividad de la Secretaría de Seguridad del Estado de México.",
    obligaciones_y_norma: "No estacionarse en lugares prohibidos, respetar los cruces peatonales y acatar el ordenamiento de vialidades y zonas de carga y descarga.",
    prevencion: "Deja libres banquetas, esquinas y cruces peatonales para garantizar una movilidad accesible, incluyente y sin obstrucciones.",
    incidentes_historicos: 73
  },
  {
    id: 6,
    categoria: "Reglamento para ciclistas",
    articulo: "Art. 62",
    descripcion: "Incumplimiento de normas de circulación segura, visibilidad o prioridad en bicicleta dentro del municipio.",
    multa: "Amonestación preventiva o multa conforme al reglamento",
    icono: "bi-bicycle",
    imagen: "ciclista.jpeg",
    imagen_extra: "cecyto_policia.jpg",
    fundamento: "Objetivos de protección a ciclistas, peatones y conductores y movilidad incluyente del Estado de México y Villa Victoria.",
    obligaciones_y_norma: "Los ciclistas deben respetar los semáforos, circular en el sentido de la vía, utilizar elementos reflejantes, mantener ambas manos en el manubrio y revisar periódicamente los frenos.",
    prevencion: "Usa prendas o elementos reflejantes, mantén tus frenos en buen estado y hazte visible en intersecciones.",
    incidentes_historicos: 41
  },
  {
    id: 7,
    categoria: "Documentación y trámites",
    articulo: "Art. 28",
    descripcion: "Circular sin licencia de conducir vigente, placas o documentación correspondiente del vehículo y del conductor.",
    multa: "15 a 20 UMA",
    icono: "bi-card-text",
    imagen: "cecyto_policia.jpg",
    imagen_extra: "poli.jpeg",
    fundamento: "Disposiciones de la Secretaría de Seguridad del Estado de México y regulación municipal del Bando Municipal 2026 de Villa Victoria.",
    obligaciones_y_norma: "Conductores de automóviles y motociclistas deben contar con licencia vigente, placas y documentación del vehículo en regla.",
    prevencion: "Revisa con anticipación la vigencia de tu licencia, placas y papeles del vehículo para evitar contratiempos en revisiones o trámites.",
    incidentes_historicos: 55
  },
  {
    id: 8,
    categoria: "Señalamientos y circulación",
    articulo: "Art. 51",
    descripcion: "No respetar señalamientos, semáforos, sentidos de circulación o cruces peatonales en calles y caminos.",
    multa: "15 a 25 UMA",
    icono: "bi-sign-stop",
    imagen: "poli.jpeg",
    imagen_extra: "mal.jpeg",
    fundamento: "Secretaría de Seguridad del Estado de México y Bando Municipal 2026 de Villa Victoria para el ordenamiento de calles, avenidas y caminos.",
    obligaciones_y_norma: "Conductores, motociclistas y ciclistas deben respetar semáforos, señalamientos y sentidos de la vía; los conductores deben ceder el paso a peatones y los peatones cruzar por pasos peatonales y observar ambos sentidos.",
    prevencion: "Observa los señalamientos y semáforos con anticipación y cede siempre el paso a peatones y ciclistas.",
    incidentes_historicos: 89
  },
  {
    id: 9,
    categoria: "Condiciones del vehículo y seguridad",
    articulo: "Art. 37",
    descripcion: "Circular con fallas mecánicas o sin casco protector certificado en motocicletas, poniendo en riesgo la seguridad vial.",
    multa: "10 a 20 UMA",
    icono: "bi-tools",
    imagen: "cinturon.jpeg",
    imagen_extra: "ciclista.jpeg",
    fundamento: "Normatividad de seguridad vial del Estado de México y prevención de accidentes en el municipio de Villa Victoria.",
    obligaciones_y_norma: "Conductores de automóviles deben mantener el vehículo en buenas condiciones mecánicas; motociclistas deben usar casco protector certificado y no transportar más personas de las permitidas.",
    prevencion: "Realiza revisiones periódicas de frenos, luces y llantas, y utiliza siempre casco certificado en motocicleta.",
    incidentes_historicos: 52
  },
  {
    id: 10,
    categoria: "Protocolos y derechos del conductor",
    articulo: "Art. 140",
    descripcion: "Convivencia responsable, cultura de respeto entre usuarios de la vía pública y apego a las disposiciones vigentes.",
    multa: "Orientación normativa y apego a procedimiento",
    icono: "bi-person-check",
    imagen: "cecyto_policia.jpg",
    imagen_extra: "poli.jpeg",
    fundamento: "Funciones de fomento a la cultura vial de la Secretaría de Seguridad del Estado de México y Bando Municipal 2026 de Villa Victoria.",
    obligaciones_y_norma: "Todos los usuarios de la vía pública (automovilistas, motociclistas, ciclistas y peatones) deben actuar con respeto mutuo y cumplir las normas aplicables en el Estado de México y Villa Victoria.",
    prevencion: "Fomenta una conducción cordial y respetuosa; conocer el reglamento protege la vida y fortalece la seguridad ciudadana.",
    incidentes_historicos: 34
  }
];

let categoriasCargadas = [...CATEGORIAS_RESPALDO];
let categoriaActualDetalle = null;
let usuarioActual = null;
let favoritos = [];
let preguntaActual = 0;
let puntaje = 0;

const bancoPreguntas = [
  {
    pregunta: "¿Cuál es la sanción o multa por sostener o manipular un teléfono celular mientras se conduce?",
    opciones: [
      { texto: "A) Solo una llamada de atención verbal", correcta: false },
      { texto: "B) Multa de 30 a 35 UMA y pérdida de puntos en licencia", correcta: true },
      { texto: "C) Retención del vehículo por 48 horas", correcta: false }
    ]
  },
  {
    pregunta: "¿Qué indica una señal de tránsito restrictiva con un círculo rojo y una barra diagonal sobre una letra P?",
    opciones: [
      { texto: "A) Estacionamiento permitido los fines de semana", correcta: false },
      { texto: "B) Prohibido estacionarse o detenerse en la zona", correcta: true },
      { texto: "C) Zona exclusiva para vehículos de carga", correcta: false }
    ]
  },
  {
    pregunta: "¿Cuál es el límite de velocidad permitido por regla general en zonas escolares si no hay señalamiento?",
    opciones: [
      { texto: "A) 20 a 30 km/h", correcta: true },
      { texto: "B) 50 km/h", correcta: false },
      { texto: "C) 70 km/h", correcta: false }
    ]
  },
  {
    pregunta: "¿Qué sucede si se conduce bajo los efectos del alcohol o sustancias que comprometen la seguridad vial?",
    opciones: [
      { texto: "A) Solo se anota una observación sin sanción", correcta: false },
      { texto: "B) Aplica arresto administrativo y sanción vial conforme a la norma", correcta: true },
      { texto: "C) Solo aplica si hay choque", correcta: false }
    ]
  },
  {
    pregunta: "¿Es obligatorio el uso del cinturón de seguridad para el conductor y ocupantes de un automóvil?",
    opciones: [
      { texto: "A) Sí, tanto para el conductor como para los ocupantes del vehículo", correcta: true },
      { texto: "B) Solo para el copiloto", correcta: false },
      { texto: "C) Solo en autopistas de cuota", correcta: false }
    ]
  }
];

function generarFolioAleatorio(longitud = 5) {
  const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let folio = "";
  for (let i = 0; i < longitud; i++) {
    folio += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  return folio;
}

document.addEventListener("DOMContentLoaded", () => {
  const vistaLogin = document.getElementById("vistaLogin");
  const vistaRegistro = document.getElementById("vistaRegistro");
  const vistaFolio = document.getElementById("vistaFolio");
  const panelPrincipal = document.getElementById("panelPrincipal");
  const vistaDetalleCategoria = document.getElementById("vistaDetalleCategoria");
  const vistaEstadisticas = document.getElementById("vistaEstadisticas");
  const vistaAdmin = document.getElementById("vistaAdmin");

  const btnIrRegistro = document.getElementById("btnIrRegistro");
  const btnCancelarRegistro = document.getElementById("btnCancelarRegistro");
  const btnVolverInicio = document.getElementById("btnVolverInicio");
  const btnValidarFolio = document.getElementById("btnValidarFolio");
  const btnVolverDesdeDetalle = document.getElementById("btnVolverDesdeDetalle");
  const btnDetalleVolverAbajo = document.getElementById("btnDetalleVolverAbajo");
  const btnAbrirEstadisticas = document.getElementById("btnAbrirEstadisticas");
  const btnIrEstadisticasHeader = document.getElementById("btnIrEstadisticasHeader");
  const btnVolverDesdeEstadisticas = document.getElementById("btnVolverDesdeEstadisticas");
  const btnIrAdminHeader = document.getElementById("btnIrAdminHeader");
  const btnVolverDesdeAdmin = document.getElementById("btnVolverDesdeAdmin");
  const btnDetalleFavorito = document.getElementById("btnDetalleFavorito");

  const registroForm = document.getElementById("registroForm");
  const inputNombre = document.getElementById("nombre");
  const inputCorreo = document.getElementById("correo");
  const inputEdad = document.getElementById("edad");
  const inputAutomovil = document.getElementById("automovil");
  const inputPlacasCarro = document.getElementById("placas_carro");
  const txtFolioGenerado = document.getElementById("txtFolioGenerado");
  const inputFolio = document.getElementById("inputFolio");
  const campoContrasenaAdmin = document.getElementById("campoContrasenaAdmin");
  const inputContrasenaAdmin = document.getElementById("inputContrasenaAdmin");

  const btnCargarCategorias = document.getElementById("btnCargarCategorias");
  const contenedorCategorias = document.getElementById("contenedorCategorias");
  const btnComenzarPrueba = document.getElementById("btnComenzarPrueba");
  const boxPreguntas = document.getElementById("boxPreguntas");
  const saludoBienvenida = document.getElementById("saludoBienvenida");
  const badgeRolActual = document.getElementById("badgeRolActual");
  const formModificarCategoria = document.getElementById("formModificarCategoria");

  function actualizarSaludoBienvenida(usuario) {
    if (!saludoBienvenida || !usuario) return;
    const texto = usuario.rol === "admin"
      ? `¡Bienvenido al Portal, Administrador ${usuario.nombre}!`
      : `¡Bienvenido al Portal, ${usuario.nombre}! (Folio: ${usuario.folio})`;
    saludoBienvenida.textContent = texto;
    saludoBienvenida.style.color = "#ffffff";
  }

  function actualizarControlesSesion() {
    const enSesion = Boolean(usuarioActual);
    if (btnIrEstadisticasHeader) {
      btnIrEstadisticasHeader.classList.toggle("d-none", !enSesion);
    }
    if (btnIrAdminHeader) {
      const esAdmin = usuarioActual && usuarioActual.rol === "admin";
      btnIrAdminHeader.classList.toggle("d-none", !esAdmin);
    }
    if (badgeRolActual) {
      if (!enSesion) {
        badgeRolActual.textContent = "Portal del Usuario";
      } else if (usuarioActual.rol === "admin") {
        badgeRolActual.textContent = "Administrador";
      } else {
        badgeRolActual.textContent = `Folio: ${usuarioActual.folio}`;
      }
    }
  }

  function cambiarVista(vistaActiva) {
    [
      vistaLogin,
      vistaRegistro,
      vistaFolio,
      panelPrincipal,
      vistaDetalleCategoria,
      vistaEstadisticas,
      vistaAdmin
    ].forEach(vista => {
      if (vista) vista.classList.add("d-none");
    });

    if (vistaActiva) vistaActiva.classList.remove("d-none");
    actualizarControlesSesion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (inputFolio && campoContrasenaAdmin) {
    inputFolio.addEventListener("input", () => {
      const valor = inputFolio.value.trim().toUpperCase();
      campoContrasenaAdmin.classList.toggle("d-none", !valor.startsWith("ADMIN"));
    });
  }

  if (btnIrRegistro) {
    btnIrRegistro.addEventListener("click", () => {
      cambiarVista(vistaRegistro);
    });
  }

  if (btnCancelarRegistro) {
    btnCancelarRegistro.addEventListener("click", () => {
      cambiarVista(vistaLogin);
    });
  }

  if (btnVolverDesdeDetalle) {
    btnVolverDesdeDetalle.addEventListener("click", () => {
      cambiarVista(panelPrincipal);
    });
  }

  if (btnDetalleVolverAbajo) {
    btnDetalleVolverAbajo.addEventListener("click", () => {
      cambiarVista(panelPrincipal);
    });
  }

  if (btnDetalleFavorito) {
    btnDetalleFavorito.addEventListener("click", () => {
      if (categoriaActualDetalle) {
        agregarFav(categoriaActualDetalle.articulo, categoriaActualDetalle.id);
      }
    });
  }

  function mostrarEstadisticas() {
    renderizarEstadisticas();
    cambiarVista(vistaEstadisticas);
  }

  if (btnAbrirEstadisticas) {
    btnAbrirEstadisticas.addEventListener("click", mostrarEstadisticas);
  }

  if (btnIrEstadisticasHeader) {
    btnIrEstadisticasHeader.addEventListener("click", mostrarEstadisticas);
  }

  if (btnVolverDesdeEstadisticas) {
    btnVolverDesdeEstadisticas.addEventListener("click", () => {
      cambiarVista(panelPrincipal);
    });
  }

  if (btnIrAdminHeader) {
    btnIrAdminHeader.addEventListener("click", async () => {
      await cargarDatosAdmin();
      cambiarVista(vistaAdmin);
    });
  }

  if (btnVolverDesdeAdmin) {
    btnVolverDesdeAdmin.addEventListener("click", () => {
      cambiarVista(panelPrincipal);
    });
  }

  if (formModificarCategoria) {
    formModificarCategoria.addEventListener("submit", async (e) => {
      e.preventDefault();
      const idCat = parseInt(document.getElementById("adminCategoriaId").value, 10);
      const nuevaMulta = document.getElementById("adminCategoriaMulta").value.trim();
      const nuevaDesc = document.getElementById("adminCategoriaDescripcion").value.trim();
      const msgEl = document.getElementById("mensajeAdminModificacion");

      const cambios = { multa: nuevaMulta };
      if (nuevaDesc) cambios.descripcion = nuevaDesc;

      if (supabaseCliente) {
        const { error } = await supabaseCliente
          .from("categorías")
          .update(cambios)
          .eq("id", idCat);

        if (error) {
          if (msgEl) {
            msgEl.className = "mt-2 small fw-semibold text-danger";
            msgEl.textContent = `Error en Supabase: ${error.message}`;
          }
          return;
        }
      }

      categoriasCargadas = categoriasCargadas.map(cat => {
        if (cat.id === idCat) {
          return {
            ...cat,
            multa: nuevaMulta,
            descripcion: nuevaDesc || cat.descripcion
          };
        }
        return cat;
      });

      if (msgEl) {
        msgEl.className = "mt-2 small fw-semibold text-success";
        msgEl.textContent = `Categoría ${idCat} actualizada correctamente.`;
      }
      renderizarCategorias(categoriasCargadas);
    });
  }

  function validarCampo(input, condicion) {
    if (condicion) {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      return true;
    }
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  if (registroForm) {
    registroForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const esNombreValido = validarCampo(inputNombre, inputNombre.value.trim().length >= 3);
      const esCorreoValido = validarCampo(inputCorreo, validarEmail(inputCorreo.value));
      const esEdadValida = validarCampo(inputEdad, inputEdad.value !== "" && parseInt(inputEdad.value, 10) >= 18);

      if (esNombreValido && esCorreoValido && esEdadValida) {
        const folioGenerado = generarFolioAleatorio(5);
        const nuevoRegistro = {
          folio: folioGenerado,
          nombre: inputNombre.value.trim(),
          correo: inputCorreo.value.trim(),
          edad: parseInt(inputEdad.value, 10),
          automovil: inputAutomovil.value.trim() || "No especificado",
          placas_carro: inputPlacasCarro ? (inputPlacasCarro.value.trim() || "Sin placa") : "Sin placa",
          rol: "usuario"
        };

        if (supabaseCliente) {
          const { error } = await supabaseCliente
            .from("usuarios")
            .insert([nuevoRegistro]);

          if (error) {
            alert(`No se pudo guardar en Supabase: ${error.message}`);
            return;
          }
        }

        usuarioActual = nuevoRegistro;
        txtFolioGenerado.textContent = folioGenerado;
        actualizarSaludoBienvenida(usuarioActual);
        cambiarVista(vistaFolio);
      }
    });
  }

  if (btnVolverInicio) {
    btnVolverInicio.addEventListener("click", () => {
      cambiarVista(vistaLogin);
    });
  }

  if (btnValidarFolio) {
    btnValidarFolio.addEventListener("click", async () => {
      const folioTexto = inputFolio.value.trim().toUpperCase();
      const contrasenaTexto = inputContrasenaAdmin ? inputContrasenaAdmin.value.trim() : "";

      if (!folioTexto) {
        alert("Por favor ingresa tu folio válido.");
        return;
      }

      let usuarioLogin = null;

      if (supabaseCliente) {
        const { data: adminData } = await supabaseCliente
          .from("administradores")
          .select("*")
          .eq("folio", folioTexto)
          .maybeSingle();

        if (adminData) {
          if (!contrasenaTexto || adminData.contrasena !== contrasenaTexto) {
            alert("Contraseña de administrador incorrecta.");
            return;
          }
          usuarioLogin = {
            folio: adminData.folio,
            nombre: adminData.nombre,
            correo: adminData.correo,
            rol: "admin"
          };
        } else {
          const { data: userData } = await supabaseCliente
            .from("usuarios")
            .select("*")
            .eq("folio", folioTexto)
            .maybeSingle();

          if (userData) {
            usuarioLogin = userData;
          } else {
            alert("Folio no encontrado en Supabase.");
            return;
          }
        }
      } else {
        usuarioLogin = {
          folio: folioTexto,
          nombre: `Usuario ${folioTexto}`,
          rol: folioTexto.startsWith("ADMIN") ? "admin" : "usuario"
        };
      }

      usuarioActual = usuarioLogin;
      actualizarSaludoBienvenida(usuarioLogin);

      cambiarVista(panelPrincipal);
      obtenerCategorias();
      obtenerActualizacionesLey();
    });
  }

  async function obtenerActualizacionesLey() {
    const contLey = document.getElementById("contenedorActualizacionesLey");
    if (!contLey || !supabaseCliente) return;

    const { data, error } = await supabaseCliente
      .from("actualizaciones_ley")
      .select("*")
      .order("id", { ascending: true });

    if (!error && data && data.length > 0) {
      contLey.innerHTML = data.map(item => `
        <p class="mb-2"><strong>${item.fecha_referencia}:</strong> ${item.titulo} — ${item.resumen}</p>
      `).join("");
    }
  }

  async function obtenerCategorias() {
    if (!contenedorCategorias) return;
    contenedorCategorias.innerHTML = `<div class="col-12 text-center py-3"><div class="spinner-border text-light"></div></div>`;

    if (supabaseCliente) {
      const { data, error } = await supabaseCliente
        .from("categorías")
        .select("*")
        .order("id", { ascending: true });

      if (!error && data && data.length > 0) {
        const respaldoPorId = new Map(CATEGORIAS_RESPALDO.map(cat => [cat.id, cat]));
        categoriasCargadas = data.map(cat => {
          const respaldo = respaldoPorId.get(cat.id);
          return {
            ...cat,
            imagen: respaldo ? respaldo.imagen : (cat.imagen || "cecyto_policia.jpg"),
            imagen_extra: respaldo ? respaldo.imagen_extra : (cat.imagen_extra || "poli.jpeg")
          };
        });
        renderizarCategorias(categoriasCargadas);
        return;
      }
    }

    categoriasCargadas = [...CATEGORIAS_RESPALDO];
    renderizarCategorias(categoriasCargadas);
  }

  function renderizarCategorias(lista) {
    if (!contenedorCategorias) return;
    contenedorCategorias.className = "row g-3 row-cols-1 row-cols-md-2 align-items-stretch";
    contenedorCategorias.innerHTML = "";

    lista.forEach(item => {
      const imgSrc = item.imagen || "cecyto_policia.jpg";
      const col = document.createElement("div");
      col.className = "col d-flex";
      col.innerHTML = `
        <div class="card categoria-card shadow-sm p-3 w-100 h-100 d-flex flex-column justify-content-between">
          <div>
            <img src="${imgSrc}" alt="${item.categoria}" onerror="this.src='cecyto_policia.jpg'" class="border mb-3 categoria-card-img">
            <div class="d-flex flex-column align-items-start gap-1 mb-2">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle">${item.articulo}</span>
              <span class="badge bg-warning-subtle text-dark border border-warning-subtle">${item.multa}</span>
            </div>
            <h6 class="fw-bold text-dark mb-2">
              <i class="bi ${item.icono || "bi-shield-check"} text-primary me-1"></i>${item.categoria}
            </h6>
            <p class="small text-muted categoria-descripcion mb-3">${item.descripcion}</p>
          </div>

          <div class="d-grid gap-2 pt-2 border-top">
            <button class="btn btn-sm btn-primary fw-semibold" onclick="irAInformacion(${item.id})">
              Ir a información <i class="bi bi-arrow-right ms-1"></i>
            </button>
            <button class="btn btn-sm btn-outline-warning fw-semibold" onclick="agregarFav('${item.articulo}', ${item.id})">
              <i class="bi bi-star me-1"></i> Favorito
            </button>
          </div>
        </div>`;
      contenedorCategorias.appendChild(col);
    });
  }

  if (btnCargarCategorias) {
    btnCargarCategorias.addEventListener("click", obtenerCategorias);
  }

  if (btnComenzarPrueba) {
    btnComenzarPrueba.addEventListener("click", () => {
      boxPreguntas.classList.toggle("d-none");
      preguntaActual = 0;
      puntaje = 0;
      cargarPregunta();
    });
  }
});

async function agregarFav(articulo, categoriaId = null) {
  if (!favoritos.includes(articulo)) {
    favoritos.push(articulo);
    const cantEl = document.getElementById("cantFavs");
    const cont = document.getElementById("contenedorFavs");
    if (cantEl) cantEl.textContent = `${favoritos.length} Guardados`;
    if (cont) {
      if (favoritos.length === 1) {
        cont.innerHTML = `<span class="badge bg-secondary mb-2" id="cantFavs">1 Guardado</span>`;
      }
      const item = document.createElement("div");
      item.className = "p-1 bg-light rounded border mb-1 small fw-semibold";
      item.textContent = articulo;
      cont.appendChild(item);
    }

    if (supabaseCliente && categoriaId) {
      await supabaseCliente.from("favoritos").insert([{
        folio_usuario: usuarioActual ? usuarioActual.folio : "INVITADO",
        categoria_id: categoriaId
      }]);
    }
  }
}

function irAInformacion(idCategoria) {
  const vistaDetalle = document.getElementById("vistaDetalleCategoria");
  const item = categoriasCargadas.find(cat => cat.id === idCategoria);
  if (!item || !vistaDetalle) return;

  categoriaActualDetalle = item;

  const imgEl = document.getElementById("detalleImagen");
  if (imgEl) {
    imgEl.src = item.imagen || "cecyto_policia.jpg";
    imgEl.onerror = () => { imgEl.src = "cecyto_policia.jpg"; };
  }

  const imgExtraEl = document.getElementById("detalleImagenExtra");
  if (imgExtraEl) {
    imgExtraEl.src = item.imagen_extra || "poli.jpeg";
    imgExtraEl.onerror = () => { imgExtraEl.src = "cecyto_policia.jpg"; };
  }

  document.getElementById("detalleEncabezadoCat").textContent = item.categoria;
  document.getElementById("detalleTitulo").textContent = item.categoria;
  document.getElementById("detalleArticulo").textContent = item.articulo;
  document.getElementById("detalleMulta").textContent = `Multa: ${item.multa}`;
  document.getElementById("detalleDescripcion").textContent = item.descripcion;
  document.getElementById("detalleFundamento").textContent = item.fundamento || "Secretaría de Seguridad del Estado de México y Bando Municipal 2026 de Villa Victoria.";
  document.getElementById("detalleObligaciones").textContent = item.obligaciones_y_norma || "Cumplimiento de normas viales para conductores, motociclistas, ciclistas y peatones.";
  document.getElementById("detallePrevencion").textContent = item.prevencion || "Conocer y aplicar el reglamento protege la vida y fomenta la movilidad segura en Villa Victoria.";

  document.querySelectorAll("main > div").forEach(div => div.classList.add("d-none"));
  vistaDetalle.classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderizarEstadisticas() {
  const contBarras = document.getElementById("contenedorBarrasEstadistica");
  if (!contBarras) return;

  const base = categoriasCargadas.length > 0 ? categoriasCargadas : CATEGORIAS_RESPALDO;
  const maxValor = Math.max(...base.map(c => c.incidentes_historicos || 50), 1);

  contBarras.innerHTML = "";
  base.forEach(cat => {
    const valor = cat.incidentes_historicos || 40;
    const porcentaje = Math.min(100, Math.round((valor / maxValor) * 100));
    const bloque = document.createElement("div");
    bloque.innerHTML = `
      <div class="d-flex justify-content-between small fw-semibold mb-1">
        <span>${cat.categoria}</span>
        <span>${valor} registros</span>
      </div>
      <div class="progress" style="height: 12px;">
        <div class="progress-bar bg-primary" style="width: ${porcentaje}%"></div>
      </div>`;
    contBarras.appendChild(bloque);
  });
}

async function cargarDatosAdmin() {
  const contUsuarios = document.getElementById("listaAdminUsuarios");
  const contEvaluaciones = document.getElementById("listaAdminEvaluaciones");
  if (!contUsuarios || !contEvaluaciones) return;

  if (!supabaseCliente) {
    contUsuarios.innerHTML = "<p class='text-muted mb-0'>Coloca tu URL y clave anon de Supabase en script.js para ver los registros en vivo.</p>";
    contEvaluaciones.innerHTML = "<p class='text-muted mb-0'>Sin datos disponibles por el momento.</p>";
    return;
  }

  const [{ data: usuarios }, { data: evaluaciones }] = await Promise.all([
    supabaseCliente.from("usuarios").select("*").order("id", { ascending: true }),
    supabaseCliente.from("evaluaciones").select("*").order("id", { ascending: false })
  ]);

  const listaUsuarios = usuarios || [];
  const listaEvaluaciones = evaluaciones || [];

  contUsuarios.innerHTML = listaUsuarios.length
    ? listaUsuarios.map(u => `<div class="p-2 border rounded mb-2 bg-light"><strong>${u.folio}</strong> - ${u.nombre} | Edad: ${u.edad || "-"} | Placas: ${u.placas_carro || "Sin placa"} (${u.rol})</div>`).join("")
    : "<p class='text-muted mb-0'>Sin usuarios registrados aún.</p>";

  contEvaluaciones.innerHTML = listaEvaluaciones.length
    ? listaEvaluaciones.map(ev => `<div class="p-2 border rounded mb-2 bg-light"><strong>Folio ${ev.folio_usuario}</strong>: ${ev.puntaje}/${ev.total_preguntas} (${ev.porcentaje}%)</div>`).join("")
    : "<p class='text-muted mb-0'>Sin evaluaciones registradas aún.</p>";
}

function cargarPregunta() {
  const p = bancoPreguntas[preguntaActual];
  document.getElementById("contadorPregunta").textContent = `Pregunta ${preguntaActual + 1}/${bancoPreguntas.length}`;
  document.getElementById("textoPregunta").textContent = p.pregunta;
  document.getElementById("resPregunta").textContent = "";
  document.getElementById("btnSiguientePregunta").classList.add("d-none");

  const contenedor = document.getElementById("contenedorOpciones");
  contenedor.innerHTML = "";

  p.opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-secondary btn-sm text-start";
    btn.textContent = op.texto;
    btn.onclick = () => verificarRespuesta(op.correcta, btn);
    contenedor.appendChild(btn);
  });
}

function verificarRespuesta(esCorrecta, botonSeleccionado) {
  const botones = document.getElementById("contenedorOpciones").children;
  for (let b of botones) {
    b.disabled = true;
  }

  const res = document.getElementById("resPregunta");
  if (esCorrecta) {
    botonSeleccionado.classList.remove("btn-outline-secondary");
    botonSeleccionado.classList.add("btn-success");
    res.className = "mt-2 small text-center fw-bold text-success";
    res.textContent = "¡Correcto!";
    puntaje++;
  } else {
    botonSeleccionado.classList.remove("btn-outline-secondary");
    botonSeleccionado.classList.add("btn-danger");
    res.className = "mt-2 small text-center fw-bold text-danger";
    res.textContent = "Incorrecto.";
  }

  const btnSig = document.getElementById("btnSiguientePregunta");
  btnSig.classList.remove("d-none");

  if (preguntaActual < bancoPreguntas.length - 1) {
    btnSig.textContent = "Siguiente Pregunta";
    btnSig.onclick = () => {
      preguntaActual++;
      cargarPregunta();
    };
  } else {
    btnSig.textContent = "Ver Resultado Final";
    btnSig.onclick = mostrarResultadoFinal;
  }
}

async function mostrarResultadoFinal() {
  const mensajeRetro = puntaje >= 4
    ? "¡Excelente trabajo! Conoces muy bien las reglas de tránsito."
    : "Te recomendamos repasar las categorías y artículos del portal.";

  document.getElementById("contadorPregunta").textContent = "¡Completado!";
  document.getElementById("textoPregunta").textContent = "Has terminado la prueba del reglamento vial. Tu calificación final es:";

  const contenedor = document.getElementById("contenedorOpciones");
  contenedor.innerHTML = `
    <div class="alert alert-info text-center py-3 mb-0">
      <h4 class="fw-bold mb-1">${puntaje} / ${bancoPreguntas.length} Aciertos</h4>
      <p class="small mb-0">${mensajeRetro}</p>
    </div>
  `;

  document.getElementById("resPregunta").textContent = "";

  if (supabaseCliente) {
    const porcentaje = Number(((puntaje / bancoPreguntas.length) * 100).toFixed(2));
    await supabaseCliente.from("evaluaciones").insert([{
      folio_usuario: usuarioActual ? usuarioActual.folio : "INVITADO",
      puntaje,
      total_preguntas: bancoPreguntas.length,
      porcentaje,
      retroalimentacion: mensajeRetro
    }]);
  }

  const btnSig = document.getElementById("btnSiguientePregunta");
  btnSig.textContent = "Reiniciar Prueba";
  btnSig.onclick = () => {
    preguntaActual = 0;
    puntaje = 0;
    cargarPregunta();
  };
}
