const SITE_DATA1 = {
    hero: {
        title: "Análisis final",
        subtitle: "¿Qué soluciones propone a los problemas que afectan el bienestar y cuidado de los adultos mayores en la comuna 11 (Laureles-Estadio)?"
    },
    navigation: [
        { id: "index", label: "General", icon: "fas fa-home", active: false, url: "../index.html" },
        { id: "pregunta1", label: "Pregunta 1", icon: "fas fa-user-friends", active: false, url: "pregunta1.html" },
        { id: "pregunta2", label: "Pregunta 2", icon: "fas fa-heartbeat", active: false, url: "pregunta2.html" },
        { id: "pregunta3", label: "Pregunta 3", icon: "fas fa-users", active: false, url: "pregunta3.html" },
        { id: "analisis_final", label: "Analisis Final", icon: "fas fa-users", active: true, url: "#" },
        { id: "voces_accion", label: "Voces en acción", icon: "fas fa-bullhorn", active: false, url: "voces_accion.html" }
    ],
    solucionesLineas: [
        {
            id: "territorio",
            nombre: "Territorio accesible y amigable",
            matriz: [
                { problema: "Movilidad, infraestructura y espacio público", causa: "Barreras urbanas, aceras deterioradas, rampas bloqueadas", solucion: "Espacio público accesible, movilidad segura, ciudad amigable" },
                { problema: "Ambiente, ruido, residuos y convivencia", causa: "Cultura ciudadana insuficiente, presión turística", solucion: "Control territorial, regulación y convivencia" }
            ],
            evidencias: {
                instituciones: [
                    "Accesibilidad física.",
                    "Biblioteca en Casa.",
                    "Descentralización de servicios."
                ],
                habitantes: [
                    "Aceras.",
                    "Rampas ocupadas.",
                    "Bicicletas.",
                    "Patinetas.",
                    "Ruido nocturno.",
                    "Basuras."
                ]
            },
            tituloEstrategico: "Territorio amigable para el envejecimiento",
            solucionEstrategica: [
                "Andenes accesibles.",
                "Rampas protegidas.",
                "Control del ruido.",
                "Gestión de residuos.",
                "Espacios seguros para caminar."
            ],
            impactoEsperado: [
                "Mayor autonomía.",
                "Más movilidad.",
                "Más participación social."
            ]
        },
        {
            id: "redes",
            nombre: "Redes de cuidado y acompañamiento",
            matriz: [
                { problema: "Soledad y aislamiento", causa: "Redes familiares debilitadas", solucion: "Redes comunitarias" },
                { problema: "Salud mental", causa: "Pérdida de vínculos sociales", solucion: "Acompañamiento social" }
            ],
            evidencias: {
                instituciones: [
                    "Centro Día.",
                    "Atención psicológica.",
                    "Redes de apoyo."
                ],
                habitantes: [
                    "Viudez.",
                    "Personas confinadas.",
                    "Pastorales.",
                    "Clubes de vida."
                ]
            },
            tituloEstrategico: "Ecosistema comunitario de cuidado",
            solucionEstrategica: [
                "Clubes de vida.",
                "Redes vecinales.",
                "Acompañamiento domiciliario.",
                "Actividades culturales.",
                "Intercambio intergeneracional."
            ],
            impactoEsperado: [
                "Menor aislamiento.",
                "Mejor salud mental.",
                "Mayor integración social."
            ]
        },
        {
            id: "salud",
            nombre: "Salud integral y cuidado digno",
            matriz: [
                { problema: "Salud, cuidado y bienestar", causa: "Limitaciones del sistema de atención", solucion: "Atención integral" },
                { problema: "Dependencia funcional", causa: "Capacidades insuficientes de cuidado", solucion: "Servicios de apoyo y autocuidado" }
            ],
            evidencias: {
                instituciones: [
                    "Atención psicológica.",
                    "Seguridad alimentaria.",
                    "Autocuidado."
                ],
                habitantes: [
                    "Dificultades con EPS.",
                    "Trámites complejos.",
                    "Necesidad de acompañamiento."
                ]
            },
            tituloEstrategico: "Modelo integral de bienestar y cuidado",
            solucionEstrategica: [
                "Salud física.",
                "Salud mental.",
                "Alimentación.",
                "Autocuidado.",
                "Atención domiciliaria."
            ],
            impactoEsperado: [
                "Mejor calidad de vida.",
                "Mayor bienestar emocional.",
                "Envejecimiento saludable."
            ]
        },
        {
            id: "informacion",
            nombre: "Información accesible y participación",
            matriz: [
                { problema: "Exclusión de servicios", causa: "Brecha digital y tecnofobia", solucion: "Educación e información" },
                { problema: "Baja participación", causa: "Desconocimiento institucional", solucion: "Formación ciudadana" }
            ],
            evidencias: {
                instituciones: [
                    "Siempre participan los mismos.",
                    "Falta información centralizada."
                ],
                habitantes: [
                    "Trámites digitales complejos.",
                    "Dificultades para usar plataformas."
                ]
            },
            tituloEstrategico: "Sistema inclusivo de información y participación",
            solucionEstrategica: [
                "Información descentralizada.",
                "Canales presenciales.",
                "Alfabetización digital.",
                "Formación en derechos.",
                "Presupuesto Participativo."
            ],
            impactoEsperado: [
                "Mayor acceso a servicios.",
                "Más participación.",
                "Ciudadanía activa."
            ]
        },
        {
            id: "reconocimiento",
            nombre: "Reconocimiento y envejecimiento activo",
            matriz: [
                { problema: "Edadismo y exclusión", causa: "Prejuicios culturales e infantilización", solucion: "Campañas de sensibilización ciudadana" },
                { problema: "Invisibilización social", causa: "Imagen negativa de la vejez", solucion: "Participación activa" }
            ],
            evidencias: {
                instituciones: [
                    "Ciudad orientada a la juventud",
                ],
                habitantes: [
                    "Rechazo a la infantilización.",
                    "Defensa de la autonomía.",
                    "Disfrute de la vida."
                ]
            },
            tituloEstrategico: "Cultura de reconocimiento y valoración de la vejez",
            solucionEstrategica: [
                "Campañas educativas.",
                "Participación social.",
                "Visibilización de capacidades.",
                "Narrativas positivas sobre el envejecimiento."
            ],
            impactoEsperado: [
                "Mayor reconocimiento social.",
                "Disminución de estereotipos.",
                "Participación activa."
            ]
        },
        {
            id: "gobernanza",
            nombre: "Gobernanza y articulación territorial",
            matriz: [
                { problema: "Fragmentación institucional", causa: "Falta de articulación", solucion: "Coordinación interinstitucional" },
                { problema: "Baja incidencia", causa: "Escasa integración entre actores", solucion: "Gobernanza colaborativa" }
            ],
            evidencias: {
                instituciones: [
                    "Competencia entre programas.",
                    "Necesidad de indicadores de articulación."
                ],
                habitantes: [
                    "Veeduría ciudadana.",
                    "Denuncia formal.",
                    "Control social."
                ]
            },
            tituloEstrategico: "Sistema territorial de gobernanza para el envejecimiento",
            solucionEstrategica: [
                "Instituciones públicas.",
                "Universidad.",
                "JAL.",
                "JAC.",
                "Secretaría de Salud.",
                "Secretaría de Inclusión.",
                "Cultura.",
                "Organizaciones sociales."
            ],
            impactoEsperado: [
                "Mayor eficiencia institucional.",
                "Mayor cobertura.",
                "Soluciones sostenibles."
            ]
        }
    ],
    organizacionTematica: {
        titulo: "Agrupación estratégica de los problemas",
        descripcion: "Los siete problemas identificados evidencian que las dificultades de las personas mayores son multidimensionales y requieren respuestas integrales.",
        dimensiones: [
            { 
                id: "fisico", 
                titulo: "Entorno Físico y Territorial", 
                icono: "fas fa-globe-americas", 
                detalles: ["Movilidad, infraestructura y espacio público", "Ambiente, ruido, residuos y convivencia"],
                interpretacion: "Las personas mayores perciben barreras físicas que limitan su autonomía y participación cotidiana. <br>Aquí aparece: Deterioro del espacio público, Dificultades de movilidad, Barreras arquitectónicas, Contaminación auditiva, y Problemas de convivencia."
            },
            { 
                id: "social", 
                titulo: "Bienestar personal y social", 
                icono: "fas fa-smile-beam", 
                detalles: ["Soledad, aislamiento y redes de apoyo", "Salud, cuidado y bienestar"],
                interpretacion: "Esta dimensión probablemente sea una de las más críticas de todo el estudio. <br>Aquí convergen: deterioro de redes familiares, dependencia funcional, necesidades de cuidado, salud física, salud mental, soledad no deseada. <br>Desde la literatura internacional sobre envejecimiento, estos suelen ser los factores con mayor impacto sobre la calidad de vida."
            },
            { 
                id: "sistemas", 
                titulo: "Inclusión, reconocimiento y participación", 
                icono: "fas fa-universal-access", 
                detalles: ["Economía, servicios, participación e inclusión", "Edadismo, reconocimiento y participación de las personas mayores"],
                interpretacion: "Los resultados muestran que muchas personas mayores experimentan procesos de exclusión social y baja participación en las decisiones que afectan su vida. <br>Esto incluye: limitaciones económicas, acceso desigual a oportunidades, discriminación por edad, falta de reconocimiento de sus capacidades, escasa incidencia en procesos comunitarios."
            },
            { 
                id: "territorio", 
                titulo: "Protección y seguridad", 
                icono: "fas fa-user-shield", 
                detalles: ["Seguridad e inseguridad"],
                interpretacion: "La percepción de inseguridad limita: desplazamientos, uso del espacio público, participación comunitaria, actividades recreativas.<br>Esto genera aislamiento progresivo."
            }
        ]
    },
    mapaCausas: {
        titulo: "Mapa de CAUSAS",
        descripcion: "Los problemas de bienestar de las personas mayores no tienen una causa única. Surgen de la interacción entre cinco sistemas: Entorno Físico, Entorno Social, Entornos Físico, Entorno Físico, Entorno Social",
        nodoCentral: "5 Sistemas Interactuantes",
        sistemasInternos: [
            "Entorno Físico",
            "Entorno Social",
            "Sistema de cuidado",
            "Institucionalidad",
            "Transformación del territorio"
        ],
        causasExteriores: [
            {
                id: "c1",
                titulo: "Territorio construido",
                interpretacion: "<b>Territorio construido para otros grupos poblacionales</b><br>Esta es una de las causas más fuertes que aparece en ambos grupos focales. Evidencias: aceras deterioradas, rampas bloqueadas, motos y bicicletas en andenes, patinetas, obstáculos urbanos, uido nocturno, uso comercial intensivo del espacio. <br>Los habitantes hablan de ello constantemente, las instituciones también lo reconocen."
            },
            {
                id: "c2",
                titulo: "Redes Débiles",
                interpretacion: "<b>Debilitamiento de las redes familiares y comunitarias</b><br>Aparece en ambos grupos.<br>Las personas mayores mencionan: viudez, hijos que ya no viven cerca, pérdida de amigos, personas completamente solas.<br>Las instituciones hablan de: abandono, necesidad de acompañamiento, salud mental."
            },
            {
                id: "c3",
                titulo: "Modelo Institucional lejano",
                interpretacion: "<b>Modelo institucional lejano y poco accesible</b><br>Esta es quizás la principal coincidencia entre los dos grupos. Los programas existen, pero muchas personas no acceden, porque existen: barreras de información, barreras digitales, exceso de trámites, poca divulgación, poca descentralización. <br>Frase clave de ambos grupos: 'Siempre participan los mismos'."
            },
            {
                id: "c4",
                titulo: "Brecha digital",
                interpretacion: "<b>Brecha digital</b><br>Esta no aparece tan claramente en las encuestas pero emerge con muchísima fuerza en los grupos focales. <br>Especialmente por: <br> <b>Salud:</b> citas médicas, autorizaciones, plataformas digitales. <br><b>Información:</b> WhatsApp, sitios web, redes sociales."
            },
            {
                id: "c5",
                titulo: "Caultura ciudadana",
                interpretacion: "<b>Cultura ciudadana insuficiente Esta es una causa transversal.</b><br>Aparece en: parqueo sobre rampas, ruido, contaminación, manejo de residuos, edadismo."
            },
            {
                id: "c6",
                titulo: "Edadismo",
                interpretacion: "<b>Edadismo y representación negativa de la vejez</b><br> Esta causa fue particularmente fuerte en la relatoría comunitaria. <br> Aparecen expresiones como: infantilización, visión asistencialista, asociación permanente entre vejez y enfermedad."
            },
            {
                id: "c7",
                titulo: "Gentrificación",
                interpretacion: "<b>Gentrificación y transformación territorial</b><br>Este tema emerge en ambos grupos.<br>Especialmente por: aumento del costo de vida, turistificación, pérdida del comercio tradicional, población flotante, pérdida de arraigo."
            },
            {
                id: "c8",
                titulo: "Fragmentación institucional",
                interpretacion: "<b>Fragmentación institucional</b><br>La mencionan repetidamente los funcionarios.<br>Existen muchos actores: cultura, participación ciudadana, bibliotecas, universidad, JAL, JAC, Secretaría de Inclusión.<br>Pero funcionan de forma aislada."
            }
        ]
    }
};