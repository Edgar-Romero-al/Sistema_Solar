==============================================================================
PROYECTO: SISTEMA SOLAR INTERACTIVO - WEB APP
==============================================================================

AUTOR:       Edgar Romero Alarcón
MATRÍCULA:   238440
MATERIA:     Sistemas Web
INSTITUCIÓN: Universidad Autónoma de Ciudad Juárez (UACJ)
FECHA:       20 Noviembre, 2025

------------------------------------------------------------------------------
1. DESCRIPCIÓN DEL PROYECTO
------------------------------------------------------------------------------
Este proyecto es una aplicación web educativa e interactiva diseñada para la 
exploración del Sistema Solar. 

CARACTERÍSTICAS PRINCIPALES:
- Visualización 3D: Integración de modelos interactivos usando Spline.
- Base de Datos en Tiempo Real: Sistema de comentarios impulsado por Google Firebase.
- Buscador Dinámico: Filtrado de información en tiempo real mediante JavaScript.
- Audio Ambiental: Reproductor de música con controles de interfaz personalizados.

------------------------------------------------------------------------------
2. TECNOLOGÍAS UTILIZADAS
------------------------------------------------------------------------------
- LENGUAJES: HTML5, CSS, JavaScript (ES6 Modules).
- LIBRERÍAS: 
  * AOS (Animate On Scroll) para transiciones de entrada.
  * Spline Viewer para renderizado 3D WebGL.
- BACKEND / BAAS: Google Firebase (Realtime Database).
- FUENTES: Google Fonts (Orbitron, Space Mono, Poppins).
- HOSTING: Netlify (Despliegue continuo).

------------------------------------------------------------------------------
3. ESTRUCTURA DEL PROYECTO (ARCHIVOS)
------------------------------------------------------------------------------

/ (Raíz del proyecto)
│
├── index.html            # PÁGINA DE INICIO (LANDING PAGE)
│                         - Contiene el fondo 3D principal y el menú de acceso.
│                         - Incluye widget de reloj en tiempo real.
│
├── mercurio.html         # PLANTILLA DE DETALLE (PLANETAS)
│                         - (Y archivos similares para los demás planetas).
│                         - Muestra el modelo 3D específico del planeta.
│                         - Incluye slider informativo y galería de videos.
│                         - Contiene el reproductor de audio específico.
│
├── datos.html            # BASE DE DATOS Y BÚSQUEDA
│                         - Interfaz de tarjetas (Grid System).
│                         - Motor de búsqueda por palabras clave (tags).
│                         - Referencias bibliográficas y fuentes.
│
├── comentarios.html      # MÓDULO DE INTERACCIÓN
│                         - Formulario de envío de mensajes.
│                         - Lista de comentarios sincronizada con Firebase.
│
├── style2.css            # HOJA DE ESTILOS GLOBAL
│                         - Definición de variables, Flexbox, Grid y animaciones.
│                         - Estilos de Glassmorphism y tipografía.
│
├── script.js             # LÓGICA DEL SISTEMA (CONTROLADOR)
│                         - Configuración y conexión a Firebase.
│                         - Controladores de Audio, Video y Sliders.
│                         - Lógica de filtrado de búsqueda.
│
└── assets/               # RECURSOS MULTIMEDIA
    ├── galaxy.mp4        - Video de fondo (bucle).
    ├── uacj.png          - Logotipo institucional.
    └── [Audios/Img]      - Archivos mp3 y jpg complementarios.

------------------------------------------------------------------------------
4. INSTALACIÓN Y EJECUCIÓN
------------------------------------------------------------------------------
IMPORTANTE: Debido al uso de Módulos de JavaScript (ES6) y políticas de seguridad 
CORS de los navegadores, este proyecto NO funcionará correctamente si se abre 
directamente desde el archivo (protocolo file://).

OPCIÓN A (RECOMENDADA - ONLINE):
Visite el enlace de producción: 
https://dulcet-mousse-ecdbfb.netlify.app/

OPCIÓN B (LOCAL):
1. Se requiere un servidor local.
2. Si usa VS Code, instale la extensión "Live Server".
3. Haga clic derecho en 'index.html' y seleccione "Open with Live Server".

------------------------------------------------------------------------------
5. CRÉDITOS Y REFERENCIAS
------------------------------------------------------------------------------
- Información y multimedia: NASA Science / Solar System Exploration.
- Modelos 3D: Spline Community.
- Iconos: SVG Repo / Flaticon.

==============================================================================