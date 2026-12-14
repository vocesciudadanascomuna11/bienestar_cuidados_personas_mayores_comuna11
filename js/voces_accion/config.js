const SITE_DATA1 = {
    hero: {
        title: "Voces en Acción",
        subtitle: " ¿Qué soluciones propone a los problemas que afectan el bienestar y cuidado de los adultos mayores en la comuna 11 (Laureles-Estadio)?"
    },

    navigation: [
        { id: "index", label: "General", icon: "fas fa-home", active: false, url: "../index.html" },
        { id: "pregunta1", label: "Pregunta 1", icon: "fas fa-user-friends", active: false, url: "pregunta1.html" },
        { id: "pregunta2", label: "Pregunta 2", icon: "fas fa-heartbeat", active: false, url: "pregunta2.html" },
        { id: "pregunta3", label: "Pregunta 3", icon: "fas fa-users", active: false, url: "pregunta3.html" },
        { id: "analisis_final", label: "Analisis Final", icon: "fas fa-users", active: false, url: "analisis_final.html" },
        { id: "voces_accion", label: "Voces en acción", icon: "fas fa-bullhorn", active: true, url: "voces_accion.html" }
    ],

    // Configuración de las 3 pestañas de Voces en Acción
    vocesAccionTabs: [
        {
            id: "imagenes",
            label: "Imágenes",
            icon: "fas fa-images",
            active: true,
            encabezado: "VOCES CIUDADANAS",
            subtitulo: "Bienestar y cuidado de las personas mayores — Comuna 11",
            descripcion: "Galería fotográfica y registro visual de encuentros comunitarios, espacio público y jornadas en el barrio Estadio y Laureles.",
            // Aquí irás agregando las fotos reales desde tu carpeta ../img/voces_accion/galeria/
            galeria: [
                {
                    id: "img-01",
                    src: "../img/GrupoFocal/GrupoFocal1.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Encuentro de adultos mayores en la Comuna 11",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Registro del diálogo participativo con habitantes y líderes comunitarios sobre las condiciones de bienestar, acompañamiento y cuidado de las personas mayores en el sector."
                },
                {
                    id: "img-02",
                    src: "../img/GrupoFocal/GrupoFocal2.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Recorrido por andenes y cruces peatonales",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Observación en territorio de las condiciones de movilidad, rampas de acceso y tiempos de cruce semafórico que impactan la autonomía diaria de los adultos mayores."
                },
                {
                    id: "img-03",
                    src: "../img/GrupoFocal/GrupoFocal3.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Jornada de integración y memoria barrial",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Parques de la Comuna 11",
                    descripcion: "Espacio de encuentro intergeneracional donde las personas mayores compartieron sus experiencias de vida y propuestas para fortalecer las redes de apoyo comunitario."
                },
                {
                    id: "img-04",
                    src: "../img/GrupoFocal/GrupoFocal4.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Taller de escucha y cartografía social",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Mapeo colectivo de los puntos críticos de ruido, seguridad y oferta institucional en los barrios de la Comuna 11 Laureles-Estadio."
                },
                {
                    id: "img-05",
                    src: "../img/GrupoFocal/GrupoFocal5.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Mesa de trabajo con organizaciones sociales",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Articulación entre actores comunitarios, academia e instituciones locales para recoger propuestas concretas frente al cuidado integral del adulto mayor."
                },
                {
                    id: "img-06",
                    src: "../img/GrupoFocal/GrupoFocal6.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Zonas verdes y lugares de estancia segura",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Identificación de parques y espacios públicos que requieren mejor iluminación, mobiliario adecuado y vigilancia para el disfrute seguro de las personas mayores."
                },
                {
                    id: "img-07",
                    src: "../img/GrupoFocal/GrupoFocal7.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Círculo de palabra sobre redes de cuidado",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Conversatorio sobre la importancia de combatir la soledad y promover actividades culturales y recreativas cercanas a los hogares de los adultos mayores."
                },
                {
                    id: "img-08",
                    src: "../img/GrupoFocal/GrupoFocal8.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-09",
                    src: "../img/GrupoFocal/GrupoFocal9.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-10",
                    src: "../img/GrupoFocal/GrupoFocal10.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-11",
                    src: "../img/GrupoFocal/GrupoFocal11.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-12",
                    src: "../img/GrupoFocal/GrupoFocal12.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-13",
                    src: "../img/GrupoFocal/GrupoFocal13.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-14",
                    src: "../img/GrupoFocal/GrupoFocal14.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-15",
                    src: "../img/GrupoFocal/GrupoFocal15.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-16",
                    src: "../img/GrupoFocal/GrupoFocal16.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-17",
                    src: "../img/GrupoFocal/GrupoFocal17.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-18",
                    src: "../img/GrupoFocal/GrupoFocal18.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-19",
                    src: "../img/GrupoFocal/GrupoFocal19.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-20",
                    src: "../img/GrupoFocal/GrupoFocal20.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-21",
                    src: "../img/GrupoFocal/GrupoFocal21.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-22",
                    src: "../img/GrupoFocal/GrupoFocal22.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-23",
                    src: "../img/GrupoFocal/GrupoFocal23.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-24",
                    src: "../img/GrupoFocal/GrupoFocal24.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-25",
                    src: "../img/GrupoFocal/GrupoFocal25.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-26",
                    src: "../img/GrupoFocal/GrupoFocal26.webp",
                    tag: "GRUPO FOCAL",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-27",
                    src: "../img/TallerAutocuidado/TallerAutocuidado1.webp",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-28",
                    src: "../img/TallerAutocuidado/TallerAutocuidado2.webp",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-29",
                    src: "../img/TallerAutocuidado/TallerAutocuidado3.webp",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-30",
                    src: "../img/TallerAutocuidado/TallerAutocuidado4.webp",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-31",
                    src: "../img/TallerAutocuidado/TallerAutocuidado5.webp",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                }

            ]
        },
        {
            id: "videos",
            label: "Videos",
            icon: "fas fa-video",
            active: false,
            encabezado: "VOCES CIUDADANAS — AUDIOVISUAL",
            subtitulo: "Relatos, testimonios y piezas audiovisuales del territorio",
            descripcion: "Espacio destinado a entrevistas, cápsulas audiovisuales y registros de las voces ciudadanas en la Comuna 11.",
            items: [
                { tag: "TESTIMONIO", titulo: "Voces de la comunidad mayor", meta: "Pieza audiovisual • Comuna 11" },
                { tag: "TERRITORIO", titulo: "Movilidad y cuidado cotidiano", meta: "Pieza audiovisual • Laureles-Estadio" }
            ]
        },
        {
            id: "informes",
            label: "Informes",
            icon: "fas fa-file-alt",
            active: false,
            encabezado: "VOCES CIUDADANAS — INFORMES",
            subtitulo: "Síntesis, relatorías y documentos de análisis del proceso",
            descripcion: "Documentos e informes derivados del trabajo con habitantes e instituciones en la Comuna 11.",
            items: [
                { tag: "SÍNTESIS", titulo: "Informe de hallazgos y propuestas", meta: "Documento de trabajo • Comuna 11" },
                { tag: "ARTICULACIÓN", titulo: "Lineamientos de bienestar y cuidado", meta: "Documento de trabajo • Laureles-Estadio" }
            ]
        }
    ]
};