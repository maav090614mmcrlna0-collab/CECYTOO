# CECyTo Vial — Portal de Cultura y Reglamento Vial

Aplicación web interactiva desarrollada para el **Plantel Villa Victoria**, orientada a difundir el reglamento y las normas viales aplicables en el municipio de Villa Victoria y el Estado de México, facilitar la consulta de categorías de tránsito y evaluar los conocimientos de los usuarios mediante un módulo de prueba.

## Descripción general

**CECyTo Vial** permite a los usuarios registrarse con validación de edad mínima (18 años), obtener un folio único e ingresar a un panel donde pueden consultar reglamentos viales, guardar favoritos, revisar actualizaciones normativas, analizar estadísticas de impacto vial y responder un cuestionario interactivo. También cuenta con un acceso diferenciado para administradores encargado de consultar registros y evaluaciones, así como actualizar información de las categorías.

## Vistas y funcionalidades del sistema

- **Inicio de sesión y registro por folio:** Validación de campos de registro (nombre, correo, edad mayor o igual a 18 años, automóvil y placas), generación automática de folio y acceso al portal mediante folio (con campo de contraseña para rol administrador).
- **Panel principal:** Saludo personalizado según el usuario o administrador en sesión, acceso rápido a normas viales y estadísticas, sección de reglamentos favoritos, actualizaciones de ley y tarjeta de concientización vial.
- **Catálogo de 10 categorías viales:** Presentación en cuadrícula de las categorías reglamentarias (exceso de velocidad, uso del celular al volante, alcoholímetro, uso de cinturón, infracción de estacionamiento, reglamento para ciclistas, documentación y trámites, señalamientos y circulación, condiciones del vehículo y seguridad, y protocolos y derechos del conductor), mostrando artículo, multa, descripción y botón para abrir el desglose completo.
- **Pantalla de desglose por categoría:** Vista detallada con artículo, multa, descripción, marco normativo (EDOMEX y Villa Victoria), obligaciones y disposiciones viales, prevención e importancia del reglamento, e imágenes de apoyo.
- **Módulo de prueba:** Cuestionario de opción múltiple con contador de preguntas, validación inmediata de respuestas, retroalimentación y cálculo de calificación final.
- **Estadística e impacto vial:** Resumen del impacto social y de seguridad ciudadana junto con barras comparativas del volumen histórico de faltas por categoría.
- **Panel de administrador:** Consulta de usuarios registrados y resultados de evaluaciones, además de un formulario para modificar multa y descripción de una categoría.

## Arquitectura y base de datos

El proyecto funciona como aplicación cliente desde **Live Server** utilizando el SDK de **Supabase** para interactuar directamente con las tablas de la base de datos configuradas en `base de datos/esquema.sql`:

- `administradores`
- `usuarios`
- `"categorías"`
- `actualizaciones_ley`
- `evaluaciones`
- `favoritos`

## Tecnologías utilizadas

- **HTML5** (`index.html`, `normas.html`)
- **CSS3**, **Bootstrap 5.3.2** y **Bootstrap Icons** (`styles.css`)
- **JavaScript** (`script.js`)
- **Supabase** (base de datos relacional y SDK en el navegador)

## Estructura del proyecto

```text
CECYTOVIAL/
├── index.html
├── normas.html
├── script.js
├── styles.css
├── base de datos/
│   └── esquema.sql
└── README.md