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
                },
                {
                    id: "img-32",
                    src: "../img/TallerLideres1/TallerLideres1_1.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-33",
                    src: "../img/TallerLideres1/TallerLideres1_2.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-34",
                    src: "../img/TallerLideres1/TallerLideres1_3.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-35",
                    src: "../img/TallerLideres1/TallerLideres1_4.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-36",
                    src: "../img/TallerLideres1/TallerLideres1_5.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-37",
                    src: "../img/TallerLideres1/TallerLideres1_6.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-38",
                    src: "../img/TallerLideres1/TallerLideres1_7.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-39",
                    src: "../img/TallerLideres1/TallerLideres1_8.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-40",
                    src: "../img/TallerLideres1/TallerLideres1_9.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-41",
                    src: "../img/TallerLideres1/TallerLideres1_10.webp",
                    tag: "TALLER 1 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-42",
                    src: "../img/TallerLideres2/TallerLideres2_1.webp",
                    tag: "TALLER 2 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-43",
                    src: "../img/TallerLideres2/TallerLideres2_2.webp",
                    tag: "TALLER 2 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-44",
                    src: "../img/TallerLideres2/TallerLideres2_3.webp",
                    tag: "TALLER 2 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-45",
                    src: "../img/TallerLideres2/TallerLideres2_4.webp",
                    tag: "TALLER 2 LÍDERES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-46",
                    src: "../img/UniversidadJueves/UniversidadJueves1.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-47",
                    src: "../img/UniversidadJueves/UniversidadJueves2.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-48",
                    src: "../img/UniversidadJueves/UniversidadJueves3.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-49",
                    src: "../img/UniversidadJueves/UniversidadJueves4.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-50",
                    src: "../img/UniversidadJueves/UniversidadJueves5.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-51",
                    src: "../img/UniversidadJueves/UniversidadJueves6.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-52",
                    src: "../img/UniversidadJueves/UniversidadJueves7.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-53",
                    src: "../img/UniversidadJueves/UniversidadJueves8.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-54",
                    src: "../img/UniversidadJueves/UniversidadJueves9.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-55",
                    src: "../img/UniversidadJueves/UniversidadJueves10.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-56",
                    src: "../img/UniversidadJueves/UniversidadJueves11.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-57",
                    src: "../img/UniversidadJueves/UniversidadJueves12.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-58",
                    src: "../img/UniversidadJueves/UniversidadJueves13.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-59",
                    src: "../img/UniversidadJueves/UniversidadJueves14.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-60",
                    src: "../img/UniversidadJueves/UniversidadJueves15.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-61",
                    src: "../img/UniversidadJueves/UniversidadJueves16.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-62",
                    src: "../img/UniversidadJueves/UniversidadJueves17.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-63",
                    src: "../img/UniversidadJueves/UniversidadJueves18.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-64",
                    src: "../img/UniversidadJueves/UniversidadJueves19.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-65",
                    src: "../img/UniversidadJueves/UniversidadJueves20.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-66",
                    src: "../img/UniversidadJueves/UniversidadJueves21.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-67",
                    src: "../img/UniversidadJueves/UniversidadJueves22.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-68",
                    src: "../img/UniversidadJueves/UniversidadJueves23.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-69",
                    src: "../img/UniversidadJueves/UniversidadJueves24.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Socialización de hallazgos comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Presentación de las voces recopiladas y validación de las prioridades propuestas por los habitantes de Laureles-Estadio."
                },
                {
                    id: "img-70",
                    src: "../img/UniversidadJueves/UniversidadJueves25.webp",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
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
            subtitulo: "Bienestar y cuidado de las personas mayores — Comuna 11",
            descripcion: "Registro audiovisual, testimonios, pódcasts y encuentros registrados en YouTube, Instagram, Spotify, iVoox y audio local sobre el bienestar y cuidado de los adultos mayores en Laureles-Estadio.",
            // Soporta YouTube (`youtubeId` o `url`), Instagram (`platform: "instagram"` + `url` o `embedHtml` + `thumbnail`),
            // Spotify (`platform: "spotify"` + `url` o `spotifyId` + `thumbnail`),
            // iVoox (`platform: "ivoox"` + `url` o `embedHtml` + `thumbnail`)
            // y Audio local (`platform: "audio"` + `audioUrl` o `url` + `thumbnail`)
            videos: [
                {
                    id: "vid-01",
                    platform: "youtube",
                    youtubeId: "m0-SZ4zxRKc",
                    tag: "GRUPO FOCAL",
                    titulo: "Diálogo comunitario en la Comuna 11",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Registro audiovisual del encuentro con líderes y habitantes de la Comuna 11 donde se abordaron las necesidades cotidianas de cuidado, acompañamiento y espacio público."
                },
                {
                    id: "vid-02",
                    platform: "instagram",
                    url: "https://www.instagram.com/reel/DalYbuntoJy/",
                    thumbnail: "../img/TallerAutocuidado/TallerAutocuidado1.webp",
                    // Opcional: si tienes el código de inserción exacto de Instagram, pégalo en embedHtml:
                    embedHtml: "",
                    tag: "TALLER AUTOCUIDADO",
                    titulo: "Cápsula en Instagram: Jornada de autocuidado mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Síntesis breve publicada en Instagram sobre la jornada de autocuidado físico, emocional y comunitario realizada con adultos mayores del sector."
                },
                {
                    id: "vid-03",
                    platform: "youtube",
                    youtubeId: "dQw4w9WgXcQ",
                    tag: "TALLER LÍDERES",
                    titulo: "Voces del taller con líderes comunitarios",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Testimonios y propuestas surgidas en el taller de líderes sobre redes de apoyo barrial y articulación institucional."
                },
                {
                    id: "vid-04",
                    platform: "youtube",
                    youtubeId: "dQw4w9WgXcQ",
                    tag: "UNIVERSIDAD DE LOS JUEVES",
                    titulo: "Encuentro en Universidad de los Jueves",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Participación y escucha ciudadana durante la jornada en Universidad de los Jueves, recogiendo miradas sobre entornos protectores."
                },
                {
                    id: "vid-05",
                    platform: "youtube",
                    youtubeId: "dQw4w9WgXcQ",
                    tag: "TERRITORIO",
                    titulo: "Movilidad peatonal y espacios seguros",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Recorrido y reflexión sobre andenes, cruces y lugares de estancia segura para las personas mayores en la Comuna 11."
                },
                {
                    id: "vid-06",
                    platform: "youtube",
                    youtubeId: "dQw4w9WgXcQ",
                    tag: "COMUNIDAD",
                    titulo: "Redes de cuidado y solidaridad barrial",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Conversatorio comunitario sobre el fortalecimiento de la solidaridad vecinal y el acompañamiento oportuno a adultos mayores."
                },
                {
                    id: "vid-07",
                    platform: "spotify",
                    url: "https://open.spotify.com/episode/5K2e7tjHtD6ktaNazUyOkn?si=kbXBhts5QcaOSMvxtfvlmg&nd=1&dlsi=7ee50a4b028d4a0e",
                    // También puedes usar `spotifyId: "ID_EPISODIO_SPOTIFY"` y `spotifyType: "episode"` o `"show"`
                    thumbnail: "../img/GrupoFocal/GrupoFocal1.webp",
                    tag: "PODCAST",
                    titulo: "Episodio 87_Diseño para el cuidado.",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Episodio de pódcast en Spotify con diálogos y reflexiones sobre el cuidado, la participación y los entornos protectores para las personas mayores."
                }, 
                {
                    id: "vid-09",
                    platform: "ivoox",
                    url: "https://www.ivoox.com/player_ej_180153572_6_1.html?c1=ee150c",
                    embedHtml: "",
                    thumbnail: "../img/GrupoFocal/GrupoFocal2.webp",
                    tag: "PODCAST",
                    titulo: "Episodio en iVoox — Voces Ciudadanas Comuna 11",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Reproductor embebido desde iVoox. Pega en `url` el enlace del reproductor de iVoox o el `<iframe>` completo en `embedHtml`."
                }
            ]
        },
        {
            id: "informes",
            label: "Informes",
            icon: "fas fa-file-alt",
            active: false,
            encabezado: "VOCES CIUDADANAS — INFORMES",
            subtitulo: "Comunicados de prensa e informes periodísticos — Comuna 11",
            descripcion: "Consulta los comunicados de prensa e informes periodísticos en formato PDF (convertidos desde Word) directamente en el lector integrado o descárgalos.",
            // Coloca tus archivos PDF exportados desde Word en una carpeta local (ej. ../docs/informes/)
            // y opcionalmente conserva `onedriveUrl` como respaldo.
            informes: [
                {
                    id: "inf-01",
                    pdfUrl: "../docs/ComunicadosPrensa/ComunicadoPrensa1.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/GrupoFocal/GrupoFocal1.webp",
                    tag: "COMUNICADOS DE PRENSA",
                    titulo: "Comunicado de prensa: Encuentro comunitario por el bienestar del adulto mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Barrio Estadio • Comuna 11",
                    descripcion: "Comunicado oficial sobre los principales planteamientos de la comunidad en torno al cuidado, la movilidad segura y el acompañamiento de las personas mayores en Laureles-Estadio."
                },
                {
                    id: "inf-02",
                    pdfUrl: "../docs/ComunicadosPrensa/ComunicadoPrensa2.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/TallerLideres1/TallerLideres1_1.webp",
                    tag: "COMUNICADOS DE PRENSA",
                    titulo: "Informe periodístico: Entornos protectores y redes de cuidado en Laureles-Estadio",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Laureles-Estadio • Comuna 11",
                    descripcion: "Crónica y análisis periodístico basado en grupos focales, talleres con líderes y recorridos barriales sobre las condiciones cotidianas de las personas mayores."
                },
                {
                    id: "inf-03",
                    pdfUrl: "../docs/ComunicadosPrensa/ComunicadoPrensa3.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/TallerAutocuidado/TallerAutocuidado1.webp",
                    tag: "COMUNICADOS DE PRENSA",
                    titulo: "Comunicado de prensa: Jornadas de autocuidado y liderazgo comunitario",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Boletín informativo sobre las actividades de autocuidado y articulación con líderes sociales realizadas en el marco del proceso participativo."
                },
                {
                    id: "inf-04",
                    pdfUrl: "../docs/InformesPeriodisticos/InformePeriodistico1.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/UniversidadJueves/UniversidadJueves1.webp",
                    tag: "INFORMES PERIODÍSTICOS",
                    titulo: "Informe periodístico: Espacio público, parques y autonomía en la adultez mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Reportaje y síntesis de testimonios recogidos en encuentros ciudadanos sobre andenes, zonas verdes, iluminación y participación de los adultos mayores."
                },
                {
                    id: "inf-05",
                    pdfUrl: "../docs/InformesPeriodisticos/InformePeriodistico2.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/UniversidadJueves/UniversidadJueves1.webp",
                    tag: "INFORMES PERIODÍSTICOS",
                    titulo: "Informe periodístico: Espacio público, parques y autonomía en la adultez mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Reportaje y síntesis de testimonios recogidos en encuentros ciudadanos sobre andenes, zonas verdes, iluminación y participación de los adultos mayores."
                },
                {
                    id: "inf-06",
                    pdfUrl: "../docs/InformesPeriodisticos/InformePeriodistico3.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/UniversidadJueves/UniversidadJueves1.webp",
                    tag: "INFORMES PERIODÍSTICOS",
                    titulo: "Informe periodístico: Espacio público, parques y autonomía en la adultez mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Reportaje y síntesis de testimonios recogidos en encuentros ciudadanos sobre andenes, zonas verdes, iluminación y participación de los adultos mayores."
                },
                {
                    id: "inf-07",
                    pdfUrl: "../docs/InformesPeriodisticos/InformePeriodistico4.pdf",
                    onedriveUrl: "",
                    thumbnail: "../img/UniversidadJueves/UniversidadJueves1.webp",
                    tag: "INFORMES PERIODÍSTICOS",
                    titulo: "Informe periodístico: Espacio público, parques y autonomía en la adultez mayor",
                    autor: "Equipo Voces Ciudadanas",
                    fecha: "2026",
                    lugar: "Comuna 11 • Medellín",
                    descripcion: "Reportaje y síntesis de testimonios recogidos en encuentros ciudadanos sobre andenes, zonas verdes, iluminación y participación de los adultos mayores."
                }
            ]
        }
    ]
};