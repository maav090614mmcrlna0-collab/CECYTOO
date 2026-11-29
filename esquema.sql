create table administradores (
  id bigint generated always as identity primary key,
  folio text unique not null,
  nombre text not null,
  correo text not null unique,
  contrasena text not null,
  rol text not null default 'admin',
  creado_en timestamp default now()
);

create table usuarios (
  id bigint generated always as identity primary key,
  folio text unique not null,
  nombre text not null,
  correo text not null,
  edad integer not null,
  automovil text default 'No especificado',
  placas_carro text default 'Sin placa',
  rol text not null default 'usuario',
  creado_en timestamp default now()
);

create table "categorías" (
  id integer primary key,
  categoria text not null,
  articulo text not null,
  descripcion text not null,
  multa text not null,
  icono text default 'bi-shield-check',
  imagen text default 'cecyto_policia.jpg',
  imagen_extra text default 'cesito_mascota.jpg',
  fundamento text not null,
  obligaciones_y_norma text not null,
  prevencion text not null,
  incidentes_historicos integer default 0
);

create table actualizaciones_ley (
  id bigint generated always as identity primary key,
  titulo text not null,
  fecha_referencia text not null,
  resumen text not null,
  fuente text not null
);

create table evaluaciones (
  id bigint generated always as identity primary key,
  folio_usuario text not null,
  puntaje integer not null,
  total_preguntas integer not null,
  porcentaje numeric(5,2) not null,
  retroalimentacion text default '',
  fecha_evaluacion timestamp default now()
);

create table favoritos (
  id bigint generated always as identity primary key,
  folio_usuario text not null,
  categoria_id integer not null,
  creado_en timestamp default now()
);

insert into administradores (folio, nombre, correo, contrasena, rol)
values ('ADMIN01', 'Administrador CECYTO Vial', 'admin@cecytovial.edu.mx', 'Admin2026#', 'admin');

insert into "categorías" (
  id, categoria, articulo, descripcion, multa, icono, imagen, imagen_extra,
  fundamento, obligaciones_y_norma, prevencion, incidentes_historicos
)
values
  (1, 'Exceso de velocidad', 'Art. 45', 'Exceder los límites de velocidad permitidos en vías primarias, calles locales o zonas escolares de Villa Victoria.', '10 a 20 UMA', 'bi-speedometer2', 'cat_velocidad.jpg', 'cesito_velocidad.jpg', 'Secretaría de Seguridad del Estado de México (reforma localizada del 10 de noviembre de 2025) y Bando Municipal 2026 de Villa Victoria (promulgado el 5 de febrero de 2026).', 'Conductores de automóviles y motociclistas deben respetar los límites de velocidad en zonas escolares (20 a 30 km/h), zonas habitacionales (40 km/h) y vialidades con presencia de peatones, ciclistas y transporte público.', 'Reduce la velocidad en zonas escolares y tramos con neblina, lluvia o curvas; mantén distancia de seguridad para prevenir accidentes.', 145),
  (2, 'Uso del celular al volante', 'Art. 132', 'Utilizar, sostener o manipular el teléfono celular mientras el vehículo está en movimiento.', '30 a 35 UMA', 'bi-phone-vibrate', 'cat_celular.jpg', 'cesito_celular.jpg', 'Disposiciones de seguridad vial de la Secretaría de Seguridad del Estado de México y ordenamiento vial del Bando Municipal 2026 de Villa Victoria.', 'Conductores deben evitar distracciones durante la conducción y no usar el teléfono celular mientras el vehículo está en movimiento; también se recomienda a los peatones evitar usarlo al cruzar.', 'Evita distracciones al volante, detente en un lugar seguro antes de usar el teléfono y mantén la atención en el entorno.', 98),
  (3, 'Alcoholímetro', 'Art. 88', 'Conducir bajo los efectos del alcohol o sustancias que comprometan la seguridad vial y la convivencia.', 'Arresto administrativo de 24 a 36 hrs y sanción vial', 'bi-shield-exclamation', 'cat_alcoholimetro.jpg', 'cesito_alcoholimetro.jpg', 'Acciones de prevención de accidentes y vigilancia vial de la Secretaría de Seguridad del Estado de México junto con el Bando Municipal 2026 de Villa Victoria.', 'Es obligación de los conductores mantener condiciones óptimas para una conducción segura y acatar las medidas de prevención vial y seguridad ciudadana.', 'Si consumes alcohol o alguna sustancia, no conduzcas; planea tu regreso con anticipación para proteger tu vida y la de los demás.', 64),
  (4, 'Uso de cinturón', 'Art. 110', 'No utilizar correctamente el cinturón de seguridad el conductor o los ocupantes del vehículo.', '5 a 10 UMA', 'bi-person-workspace', 'cat_cinturon.jpg', 'cesito_cinturon.jpg', 'Principales disposiciones de seguridad vial de la Secretaría de Seguridad del Estado de México y políticas de protección en Villa Victoria.', 'Los conductores de automóviles deben utilizar el cinturón de seguridad y procurar que los ocupantes viajen protegidos en todo trayecto.', 'Abróchate el cinturón antes de encender el vehículo y verifica que todos los pasajeros hagan lo mismo en recorridos cortos y largos.', 82),
  (5, 'Infracción de estacionamiento', 'Art. 94', 'Estacionarse en lugares prohibidos, obstruir cruces peatonales, banquetas o áreas de circulación en Villa Victoria.', '10 a 15 UMA y posible arrastre con grúa', 'bi-p-circle', 'cat_estacionamiento.jpg', 'cesito_estacionamiento.jpg', 'Bando Municipal 2026 de Villa Victoria (organización de la circulación, ordenamiento vial y carga y descarga) y normatividad de la Secretaría de Seguridad del Estado de México.', 'No estacionarse en lugares prohibidos, respetar los cruces peatonales y acatar el ordenamiento de vialidades y zonas de carga y descarga.', 'Deja libres banquetas, esquinas y cruces peatonales para garantizar una movilidad accesible, incluyente y sin obstrucciones.', 73),
  (6, 'Reglamento para ciclistas', 'Art. 62', 'Incumplimiento de normas de circulación segura, visibilidad o prioridad en bicicleta dentro del municipio.', 'Amonestación preventiva o multa conforme al reglamento', 'bi-bicycle', 'cat_ciclistas.jpg', 'cesito_ciclistas.jpg', 'Objetivos de protección a ciclistas, peatones y conductores y movilidad incluyente del Estado de México y Villa Victoria.', 'Los ciclistas deben respetar los semáforos, circular en el sentido de la vía, utilizar elementos reflejantes, mantener ambas manos en el manubrio y revisar periódicamente los frenos.', 'Usa prendas o elementos reflejantes, mantén tus frenos en buen estado y hazte visible en intersecciones.', 41),
  (7, 'Documentación y trámites', 'Art. 28', 'Circular sin licencia de conducir vigente, placas o documentación correspondiente del vehículo y del conductor.', '15 a 20 UMA', 'bi-card-text', 'cat_documentacion.jpg', 'cesito_documentacion.jpg', 'Disposiciones de la Secretaría de Seguridad del Estado de México y regulación municipal del Bando Municipal 2026 de Villa Victoria.', 'Conductores de automóviles y motociclistas deben contar con licencia vigente, placas y documentación del vehículo en regla.', 'Revisa con anticipación la vigencia de tu licencia, placas y papeles del vehículo para evitar contratiempos en revisiones o trámites.', 55),
  (8, 'Señalamientos y circulación', 'Art. 51', 'No respetar señalamientos, semáforos, sentidos de circulación o cruces peatonales en calles y caminos.', '15 a 25 UMA', 'bi-sign-stop', 'cat_senalamientos.jpg', 'cesito_senalamientos.jpg', 'Secretaría de Seguridad del Estado de México y Bando Municipal 2026 de Villa Victoria para el ordenamiento de calles, avenidas y caminos.', 'Conductores, motociclistas y ciclistas deben respetar semáforos, señalamientos y sentidos de la vía; los conductores deben ceder el paso a peatones y los peatones cruzar por pasos peatonales y observar ambos sentidos.', 'Observa los señalamientos y semáforos con anticipación y cede siempre el paso a peatones y ciclistas.', 89),
  (9, 'Condiciones del vehículo y seguridad', 'Art. 37', 'Circular con fallas mecánicas o sin casco protector certificado en motocicletas, poniendo en riesgo la seguridad vial.', '10 a 20 UMA', 'bi-tools', 'cat_vehiculo.jpg', 'cesito_vehiculo.jpg', 'Normatividad de seguridad vial del Estado de México y prevención de accidentes en el municipio de Villa Victoria.', 'Conductores de automóviles deben mantener el vehículo en buenas condiciones mecánicas; motociclistas deben usar casco protector certificado y no transportar más personas de las permitidas.', 'Realiza revisiones periódicas de frenos, luces y llantas, y utiliza siempre casco certificado en motocicleta.', 52),
  (10, 'Protocolos y derechos del conductor', 'Art. 140', 'Convivencia responsable, cultura de respeto entre usuarios de la vía pública y apego a las disposiciones vigentes.', 'Orientación normativa y apego a procedimiento', 'bi-person-check', 'cat_protocolos.jpg', 'cesito_protocolos.jpg', 'Funciones de fomento a la cultura vial de la Secretaría de Seguridad del Estado de México y Bando Municipal 2026 de Villa Victoria.', 'Todos los usuarios de la vía pública (automovilistas, motociclistas, ciclistas y peatones) deben actuar con respeto mutuo y cumplir las normas aplicables en el Estado de México y Villa Victoria.', 'Fomenta una conducción cordial y respetuosa; conocer el reglamento protege la vida y fortalece la seguridad ciudadana.', 34);

insert into actualizaciones_ley (titulo, fecha_referencia, resumen, fuente)
values
  ('Bando Municipal 2026 de Villa Victoria', '5 de febrero de 2026', 'Regula la organización de la circulación vehicular, el ordenamiento de vialidades municipales, la carga y descarga y la prevención de conductas que afecten la seguridad.', 'Ayuntamiento de Villa Victoria'),
  ('Normatividad Vial del Estado de México', 'Reforma localizada del 10 de noviembre de 2025', 'Aplicación obligatoria en los municipios del Estado de México, incluido Villa Victoria, enfocada en prevenir accidentes, proteger a peatones, ciclistas y conductores y promover movilidad incluyente.', 'Secretaría de Seguridad del Estado de México');