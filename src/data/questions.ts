import { Question, Achievement } from '../types';

export const categories = [
  "La Voz (Narrador)",
  "El Modo (Focalización)",
  "Niveles Narrativos",
  "Anacronías y Tiempo",
  "Análisis Pro"
];

// Cada categoría y puntaje (100, 200, 300, 400, 500) tendrá un set adaptativo de 3 niveles:
// - EASY (si el jugador tiene bajo rendimiento o racha baja)
// - MEDIUM (predeterminado)
// - HARD (si el jugador está en racha de aciertos o tiene alto puntaje)
export const questionsDatabase: Record<string, Record<number, { easy: Question; medium: Question; hard: Question }>> = {
  "La Voz (Narrador)": {
    100: {
      easy: {
        id: "v_100_e",
        category: "La Voz (Narrador)",
        value: 100,
        difficulty: 1,
        question: "¿Cómo define Gérard Genette al narrador que cuenta su propia historia como protagonista?",
        options: ["Heterodiegético", "Metadiegético", "Autodiegético", "Homodiegético testigo"],
        correctAnswer: "Autodiegético",
        explanation: "El narrador autodiegético representa el grado máximo del narrador homodiegético, siendo el personaje principal de la historia que cuenta (como en Larousse o Lazarillo).",
        conceptualCategory: "narrador"
      },
      medium: {
        id: "v_100_m",
        category: "La Voz (Narrador)",
        value: 100,
        difficulty: 2,
        question: "¿Cuál es el término genético para un narrador que de por sí participa dentro de la diégesis (historia)?",
        options: ["Homodiegético", "Heterodiegético", "Extradiegético", "Alodiegético"],
        correctAnswer: "Homodiegético",
        explanation: "El narrador homodiegético está presente como personaje en la diégesis (historia) que relata, sea protagonista o testigo.",
        conceptualCategory: "narrador"
      },
      hard: {
        id: "v_100_h",
        category: "La Voz (Narrador)",
        value: 100,
        difficulty: 3,
        question: "Si un personaje-testigo narra los hechos sin ser el protagonista central (p. ej., Watson en Sherlock Holmes), Genette lo clasifica como:",
        options: ["Homodiegético", "Autodiegético", "Heterodiegético", "Extradiegético-testigo"],
        correctAnswer: "Homodiegético",
        explanation: "Watson es homodiegético porque pertenece a la diégesis como personaje secundario, pero no es autodiegético ya que el protagonista principal es Holmes.",
        conceptualCategory: "narrador"
      }
    },
    200: {
      easy: {
        id: "v_200_e",
        category: "La Voz (Narrador)",
        value: 200,
        difficulty: 1,
        question: "¿Cómo se denomina al narrador que NO forma parte del universo de la ficción que cuenta?",
        options: ["Homodiegético", "Diegético", "Autodiegético", "Heterodiegético"],
        correctAnswer: "Heterodiegético",
        explanation: "Un narrador heterodiegético es ajeno o ausente de la diégesis (historia) que está relatando, como el narrador clásico de la Ilíada.",
        conceptualCategory: "narrador"
      },
      medium: {
        id: "v_200_m",
        category: "La Voz (Narrador)",
        value: 200,
        difficulty: 2,
        question: "Genette distingue entre '¿Quién habla?' y '¿Quién ve?'. Esta distinción divide conceptualmente los términos:",
        options: [
          "Focalización y Perspectiva",
          "Voz (Narración) y Modo (Focalización)",
          "Persona gramatical y Punto de vista",
          "Diégesis y Mímesis"
        ],
        correctAnswer: "Voz (Narración) y Modo (Focalización)",
        explanation: "Genette insiste en que confundir la voz ('quién habla') con el modo ('quién ve' o percibe) es un problema recurrente en el análisis crítico clásico.",
        conceptualCategory: "narrador"
      },
      hard: {
        id: "v_200_h",
        category: "La Voz (Narrador)",
        value: 200,
        difficulty: 3,
        question: "Señale la clasificación correspondiente a un personaje de una novela que decide escribir las memorias de un ancestro fallecido hace siglos, de las cuales él es ajeno por completo:",
        options: [
          "Narrador autodiegético en nivel segundo",
          "Narrador heterodiegético en nivel intradiegético",
          "Narrador homodiegético en nivel extradiegético",
          "Narrador metadiegético-testigo"
        ],
        correctAnswer: "Narrador heterodiegético en nivel intradiegético",
        explanation: "Como personaje dentro de la novela principal, es intradiegético. Como relata una historia de la cual no es parte (la vida del ancestro), es heterodiegético.",
        conceptualCategory: "narrador"
      }
    },
    300: {
      easy: {
        id: "v_300_e",
        category: "La Voz (Narrador)",
        value: 300,
        difficulty: 2,
        question: "En el nivel narrativo básico, el acto mismo de enunciación o narración inicial se sitúa en el nivel:",
        options: ["Intradiegético", "Metadiegético", "Extradiegético", "Diegético"],
        correctAnswer: "Extradiegético",
        explanation: "El nivel extradiegético aloja el acto narrativo primero o fundacional, independiente del contenido de la historia misma.",
        conceptualCategory: "narrador"
      },
      medium: {
        id: "v_300_m",
        category: "La Voz (Narrador)",
        value: 300,
        difficulty: 3,
        question: "¿Cuál opción define mejor al narrador 'Intradiegético - Heterodiegético' en la propuesta de Genette?",
        options: [
          "Un personaje que cuenta dentro de la historia un relato del que no es protagonista ni participante.",
          "El autor implícito de una novela moderna.",
          "Un narrador que cuenta su propia vida desde el más allá.",
          "El narrador principal de la novela ajeno a la acción."
        ],
        correctAnswer: "Un personaje que cuenta dentro de la historia un relato del que no es protagonista ni participante.",
        explanation: "Por ser personaje contador de rango secundario es intradiegético, y por no pertenecer a los acontecimientos que relata es heterodiegético (como Scherezade al contar sus cuentos).",
        conceptualCategory: "narrador"
      },
      hard: {
        id: "v_300_h",
        category: "La Voz (Narrador)",
        value: 300,
        difficulty: 4,
        question: "En 'Las mil y una noches', Sherezade narra historias secundarias en las que a su vez surgen personajes que narran otros cuentos. ¿Cuál es el nivel narrativo del narrador que aparece dentro de los cuentos de Sherezade?",
        options: ["Extradiegético", "Intradiegético", "Metadiegético", "Meta-metadiegético (o de tercer grado)"],
        correctAnswer: "Meta-metadiegético (o de tercer grado)",
        explanation: "El narrador primario del libro es extradiegético; Sherezade es intradiegética; los personajes de Sherezade que toman la palabra son metadiegéticos; y los personajes dentro de esos relatos son meta-metadiegéticos.",
        conceptualCategory: "narrador"
      }
    },
    400: {
      easy: {
        id: "v_400_e",
        category: "La Voz (Narrador)",
        value: 400,
        difficulty: 3,
        question: "La 'persona' gramatical (1ª o 3ª persona) suele usarse en la teoría tradicional. Genette prefiere descartarla en favor de la relación entre el narrador y la:",
        options: ["Historia (Diferencia entre interioridad y exterioridad)", "Mímesis", "Focalización objetiva", "Estructura sintáctica"],
        correctAnswer: "Historia (Diferencia entre interioridad y exterioridad)",
        explanation: "Genette prefiere analizar si el narrador está presente como personaje o no, lo que define el carácter homo o heterodiegético, trascendiendo las limitaciones de los meros pronombres yo/él.",
        conceptualCategory: "narrador"
      },
      medium: {
        id: "v_400_m",
        category: "La Voz (Narrador)",
        value: 400,
        difficulty: 4,
        question: "Cuando un autor real se introduce físicamente o de manera ficticia e irónica en los niveles de ficción para conversar con sus personajes, Genette describe esta transgresión como:",
        options: ["Metalepsis narrativa", "Mímesis pura", "Metadiegético inverso", "Focalización extravagante"],
        correctAnswer: "Metalepsis narrativa",
        explanation: "La metalepsis es la transgresión deliberada de la frontera entre niveles narrativos (por ejemplo, el autor que entra en el mundo de los personajes o viceversa, como en Niebla de Unamuno).",
        conceptualCategory: "narrador"
      },
      hard: {
        id: "v_400_h",
        category: "La Voz (Narrador)",
        value: 400,
        difficulty: 5,
        question: "Analice teóricamente: Un relato epistolar multiperspectivista donde varios corresponsales analizan un mismo suceso en el cual todos participaron de alguna forma. Genette clasifica estas voces como:",
        options: [
          "Múltiple narración heterodiegética extradiegética",
          "Polifonía homodiegética colectiva con rango intradiegético alternado",
          "Focalización cero de grado alternado cronológicamente",
          "Metalepsis homóloga epistolar"
        ],
        correctAnswer: "Polifonía homodiegética colectiva con rango intradiegético alternado",
        explanation: "Dado que cada redactor de cartas es un personaje de la trama principal que narra sus propias vivencias, actúan alternadamente de forma homodiegética en nivel intradiegético (dentro del juego de correspondencias de la diégesis).",
        conceptualCategory: "narrador"
      }
    },
    500: {
      easy: {
        id: "v_500_e",
        category: "La Voz (Narrador)",
        value: 500,
        difficulty: 4,
        question: "¿Qué vocación o función cumple el narrador cuando interviene directamente para comentar o teorizar sobre el texto mismo o su organización narrativa?",
        options: ["Función testimonial", "Función conativa", "Función metanarrativa o metalingüística", "Función ideológica"],
        correctAnswer: "Función metanarrativa o metalingüística",
        explanation: "La función metanarrativa es aquella mediante la cual el narrador hace comentarios sobre su propio discurso y la construcción textual de la historia.",
        conceptualCategory: "narrador"
      },
      medium: {
        id: "v_500_m",
        category: "La Voz (Narrador)",
        value: 500,
        difficulty: 4,
        question: "Según Genette, las cinco funciones fundamentales del narrador son: Narrativa, De control, De comunicación, Testimonial (atestiguación) y:",
        options: ["Expresiva", "Ideológica (o de orientación)", "Persuasiva", "Poética"],
        correctAnswer: "Ideológica (o de orientación)",
        explanation: "La función ideológica del narrador abarca los comentarios morales, filosóficos u opiniones valorativas expresadas por este sobre los hechos o personajes.",
        conceptualCategory: "narrador"
      },
      hard: {
        id: "v_500_h",
        category: "La Voz (Narrador)",
        value: 500,
        difficulty: 5,
        question: "Considere una novela donde un narrador autodiegético principal interrumpe su texto para transcribir el diario íntimo de otro personaje, quien a su vez copia una carta de un tercer individuo. Describa matemáticamente la cadena jerárquica de niveles narrativos:",
        options: [
          "Extra -> Intra -> Meta -> Meta-Meta",
          "Intra -> Extra -> Meta-Extra -> Dual",
          "Extradiegético -> Intradiegético (Diario) -> Metadiegético (Carta)",
          "Extradiegético -> Intradiegético (Narrador principal) -> Metadiegético (Diario) -> Meta-metadiegético (Carta)"
        ],
        correctAnswer: "Extradiegético -> Intradiegético (Narrador principal) -> Metadiegético (Diario) -> Meta-metadiegético (Carta)",
        explanation: "El acto de narrar el diario ocurre en un nivel descendente (metadiegético), y la carta dentro de este en otro nivel menor (meta-metadiegético), donde el narrador principal inicialmente se sitúa como extradiegético al iniciar la diégesis inicial.",
        conceptualCategory: "narrador"
      }
    }
  },
  "El Modo (Focalización)": {
    100: {
      easy: {
        id: "m_100_e",
        category: "El Modo (Focalización)",
        value: 100,
        difficulty: 1,
        question: "¿Cuál es el término de Genette para el tipo de focalización donde el narrador es omnisciente y sabe más que los personajes (Narrador > Personaje)?",
        options: ["Focalización Cero", "Focalización Interna", "Focalización Externa", "Perspectiva Múltiple"],
        correctAnswer: "Focalización Cero",
        explanation: "La focalización cero indica la ausencia de restricción: el narrador sabe más que cualquier personaje y no está limitado por ningún filtro de percepción humana.",
        conceptualCategory: "focalizacion"
      },
      medium: {
        id: "m_100_m",
        category: "El Modo (Focalización)",
        value: 100,
        difficulty: 2,
        question: "Cuando la información del relato se restringe al campo de lo que ve y siente un único personaje (Narrador = Personaje), se trata de:",
        options: ["Focalización Externa", "Focalización Cero", "Focalización Interna Fija", "Focalización Estereoscópica"],
        correctAnswer: "Focalización Interna Fija",
        explanation: "La focalización interna fija significa que el relato adopta estrictamente la perspectiva de un único personaje de principio a fin.",
        conceptualCategory: "focalizacion"
      },
      hard: {
        id: "m_100_h",
        category: "El Modo (Focalización)",
        value: 100,
        difficulty: 3,
        question: "En una obra colectiva, varios personajes perciben el mismo suceso de formas enteramente contradictorias. ¿Qué tipo de focalización ocurre?",
        options: ["Focalización Cero", "Focalización Externa Múltiple", "Focalización Interna Múltiple", "Focalización Interna Fija"],
        correctAnswer: "Focalización Interna Múltiple",
        explanation: "La focalización interna múltiple ocurre cuando el mismo suceso es percibido por varios personajes de manera sucesiva (como en el mito de la verdad subjetiva o la técnica epistolar).",
        conceptualCategory: "focalizacion"
      }
    },
    200: {
      easy: {
        id: "m_200_e",
        category: "El Modo (Focalización)",
        value: 200,
        difficulty: 1,
        question: "En la focalización externa, la relación cognoscitiva entre el narrador y el personaje es la siguiente:",
        options: [
          "El Narrador sabe más que el personaje (N > P)",
          "El Narrador sabe lo mismo que el personaje (N = P)",
          "El Narrador sabe menos que el personaje (N < P)",
          "El Narrador es el personaje (N ≡ P)"
        ],
        correctAnswer: "El Narrador sabe menos que el personaje (N < P)",
        explanation: "En la focalización externa, el narrador actúa como una cámara objetiva externa; no puede penetrar en los pensamientos ni la psicología de los personajes.",
        conceptualCategory: "focalizacion"
      },
      medium: {
        id: "m_200_m",
        category: "El Modo (Focalización)",
        value: 200,
        difficulty: 2,
        question: "Si una novela sigue de forma interna a varios personajes alternando de un capítulo a otro, Genette denomina a esta focalización como:",
        options: ["Focalización Interna Variable", "Focalización Interna Fija", "Focalización Externa Dinámica", "Focalización Omnipresente"],
        correctAnswer: "Focalización Interna Variable",
        explanation: "La focalización interna es variable cuando el centro de perspectiva va cambiando de un personaje a otro en el transcurso del relato.",
        conceptualCategory: "focalizacion"
      },
      hard: {
        id: "m_200_h",
        category: "El Modo (Focalización)",
        value: 200,
        difficulty: 3,
        question: "¿Cómo se denomina la infracción narratológica en la que el narrador da MENOS información de la debida o esperada según el tipo de focalización establecida?",
        options: ["Paralepsis", "Paralipsis", "Metalepsis", "Análogo negativo"],
        correctAnswer: "Paralipsis",
        explanation: "La paralipsis es una omisión lateral de información. Por ejemplo, en una focalización interna, omitir deliberadamente un pensamiento clave del personaje focalizador.",
        conceptualCategory: "focalizacion"
      }
    },
    300: {
      easy: {
        id: "m_300_e",
        category: "El Modo (Focalización)",
        value: 300,
        difficulty: 2,
        question: "Un narrador en primera persona que describe friamente el comportamiento exterior de otras personas sin juzgarlas tiene una focalización:",
        options: ["Interna", "Externa", "Cero", "Metarrelativa"],
        correctAnswer: "Externa",
        explanation: "Es externa porque los hechos se describen desde el exterior sin acceder al flujo introspectivo de la mente del otro personaje.",
        conceptualCategory: "focalizacion"
      },
      medium: {
        id: "m_300_m",
        category: "El Modo (Focalización)",
        value: 300,
        difficulty: 3,
        question: "¿Qué es una 'paralepsis' según la taxonomía de alteraciones narrativas de Genette?",
        options: [
          "Omitir un acontecimiento esencial para revelar la sorpresa al final.",
          "Dar de manera transgresora más información de la permitida por la focalización vigente.",
          "El salto de un personaje fuera del texto.",
          "El adelanto cronológico de un suceso futuro de forma elíptica."
        ],
        correctAnswer: "Dar de manera transgresora más información de la permitida por la focalización vigente.",
        explanation: "La paralepsis consiste en sobrepasar el código narrativo de focalización, por ejemplo, dando pensamientos de un tercero cuando se está en focalización interna estricta de otro personaje.",
        conceptualCategory: "focalizacion"
      },
      hard: {
        id: "m_300_h",
        category: "El Modo (Focalización)",
        value: 300,
        difficulty: 4,
        question: "Si un relato utiliza un narrador homodiegético en primera persona que reconstruye su infancia y adopta estrictamente la visión inocente y limitada que tenía de niño, Genette señala que el focalizador es:",
        options: [
          "El 'Yo' narrador plenamente omnisciente",
          "El 'Yo' narrado (la versión infantil, personaje)",
          "El autor implícito",
          "Un foco cero temporal"
        ],
        correctAnswer: "El 'Yo' narrado (la versión infantil, personaje)",
        explanation: "En narraciones autobiográficas se distingue entre el 'yo' narrador (su estado actual) y el 'yo' narrado (el niño en el pasado). En este caso el focalizador es el yo narrado temporal.",
        conceptualCategory: "focalizacion"
      }
    },
    400: {
      easy: {
        id: "m_400_e",
        category: "El Modo (Focalización)",
        value: 400,
        difficulty: 3,
        question: "¿Cómo clasifica Genette un relato que tiene un narrador omnisciente pero que voluntariamente oculta los motivos de los personajes y los describe como si los viera un detective de forma ajena?",
        options: [
          "Focalización cero enmascarada de externa",
          "Focalización interna con paralipsis",
          "Focalización externa sintáctica",
          "Metalepsis del modo"
        ],
        correctAnswer: "Focalización cero enmascarada de externa",
        explanation: "El narrador simula ser ignorante mediante una focalización externa sostenida de forma estilística, aunque por definición de su nivel mantiene el control cero latente.",
        conceptualCategory: "focalizacion"
      },
      medium: {
        id: "m_400_m",
        category: "El Modo (Focalización)",
        value: 400,
        difficulty: 4,
        question: "Analicemos la obra 'El halcón maltés'. El narrador describe las acciones de Sam Spade minuciosamente (entra a la oficina, enciende un cigarrillo, gesticula) pero nunca declara qué está pensando, sintiendo o planeando. ¿Cuál es su focalización?",
        options: ["Focalización Cero", "Focalización Interna Fija", "Focalización Externa", "Focalización Virtual"],
        correctAnswer: "Focalización Externa",
        explanation: "Esta es la técnica clásica conductista (o 'behaviorista') de la novela negra, donde el narrador es un testigo neutral o cámara que registra solo lo perceptible sensorialmente, clasificada por Genette como externa.",
        conceptualCategory: "focalizacion"
      },
      hard: {
        id: "m_400_h",
        category: "El Modo (Focalización)",
        value: 400,
        difficulty: 5,
        question: "Se da un caso donde un narrador omnisciente en focalización cero describe una fiesta de sociedad. De pronto, el relato detalla los pensamientos subconscientes exactos de todos los invitados simultáneamente en un solo instante congelado. ¿Por qué esto se clasifica tradicionalmente como focalización cero en lugar de una violación modal masiva?",
        options: [
          "Porque el narrador posee licencia extradiegética absoluta sin límites locales de espacio-tiempo.",
          "Porque al ser omnisciente, el código de la focalización cero no tiene límites informativos restrictivos.",
          "Porque Genette no reconoce la existencia de la focalización de múltiples sujetos simultáneos.",
          "Es un error del analista; por definición es una paralipsis estructural."
        ],
        correctAnswer: "Porque al ser omnisciente, el código de la focalización cero no tiene límites informativos restrictivos.",
        explanation: "La focalización cero, por definición genettiana, carece de filtros. Puede saltar de mente en mente instantáneamente debido a que el narrador sabe más que todos ellos y no tiene filtro perceptivo obligatorio.",
        conceptualCategory: "focalizacion"
      }
    },
    500: {
      easy: {
        id: "m_500_e",
        category: "El Modo (Focalización)",
        value: 500,
        difficulty: 4,
        question: "Si un narrador homodiegético protagonista oculta en su diario su propio plan de asesinato que cometió anoche, alegando lagunas mentales ficticias, está cometiendo una:",
        options: ["Paralepsis subjetiva", "Paralipsis deliberada por trampa modal", "Focalización cero mentirosa", "Heterorreferencia"],
        correctAnswer: "Paralipsis deliberada por trampa modal",
        explanation: "Ocultar intencionalmente hechos clave del propio flujo de conciencia o memoria del personaje focalizador es una paralipsis, violando la confiabilidad del pacto de focalización interna.",
        conceptualCategory: "focalizacion"
      },
      medium: {
        id: "m_500_m",
        category: "El Modo (Focalización)",
        value: 500,
        difficulty: 5,
        question: "¿Cómo define la teoría de Genette la vinculación entre los conceptos de 'Focalización' y 'Distancia Narrativa' dentro de la categoría general del Modo?",
        options: [
          "La distancia mide la cantidad de palabras; la focalización el punto de vista espacial.",
          "La distancia regula la cantidad de información narrativa (mímesis/diégesis); la focalización regula el canal o el sesgo subjetivo.",
          "No hay relación; pertenecen a categorías enteramente distintas de la sintaxis narrativa.",
          "Ambas miden la cantidad de personajes que participan de los diálogos en escena."
        ],
        correctAnswer: "La distancia regula la cantidad de información narrativa (mímesis/diégesis); la focalización regula el canal o el sesgo subjetivo.",
        explanation: "El Modo para Genette tiene dos aspectos: la distancia (cuánto texto se dedica a mostrar vs. contar) y la focalización (la perspectiva que filtra los sucesos).",
        conceptualCategory: "focalizacion"
      },
      hard: {
        id: "m_500_h",
        category: "El Modo (Focalización)",
        value: 500,
        difficulty: 5,
        question: "En una obra vanguardista se lee: 'Siento frío en mi piel de mármol frío, mientras contemplo la estatua que soy'. El narrador describe sus pensamientos como objeto inanimado desde su propia perspectiva interna, pero describe su fisonomía desde el plano de un transeúnte que pasa. Esto constituye:",
        options: [
          "Metafocalización híbrida simultánea (fusión interna/externa)",
          "Paralepsis ontológica sistemática",
          "Focalización cero de grado inmanente",
          "Metalepsis de corte autodiegético"
        ],
        correctAnswer: "Metafocalización híbrida simultánea (fusión interna/externa)",
        explanation: "A esta perturbación narrativa en la que el sujeto se focaliza a sí mismo alternadamente y de manera simultánea como interno (su conciencia inanimada) y externo (como estatua vista desde fuera por otros) se le conoce como metafocalización híbrida.",
        conceptualCategory: "focalizacion"
      }
    }
  },
  "Niveles Narrativos": {
    100: {
      easy: {
        id: "n_100_e",
        category: "Niveles Narrativos",
        value: 100,
        difficulty: 1,
        question: "Cuando un personaje dentro de una novela se pone a contar un cuento, ¿en qué nivel narrativo general se encuentra esa historia secundaria?",
        options: ["Extradiegético", "Intradiegético", "Metadiegético", "Metaléptico"],
        correctAnswer: "Metadiegético",
        explanation: "La historia contada por un personaje pertenece al nivel metadiegético (la historia de segundo grado, o relato dentro del relato).",
        conceptualCategory: "niveles"
      },
      medium: {
        id: "n_100_m",
        category: "Niveles Narrativos",
        value: 100,
        difficulty: 2,
        question: "¿Qué vocablo propone Genette para designar al mundo ficcional primario de la obra en el cual actúan los personajes?",
        options: ["Metadiégesis", "Extradiégesis", "Diégesis o Intradiégesis", "Paradiégesis"],
        correctAnswer: "Diégesis o Intradiégesis",
        explanation: "La diégesis (o intradiegético) es el nivel en el que viven y actúan los personajes de la historia base narrada en primera instancia.",
        conceptualCategory: "niveles"
      },
      hard: {
        id: "n_100_h",
        category: "Niveles Narrativos",
        value: 100,
        difficulty: 3,
        question: "Un narrador omnisciente clásico que escribe el preludio histórico de una civilización ficticia antes de presentar a los personajes principales se ubica en el rango:",
        options: ["Extradiegético", "Metadiegético", "Intradiegético", "Interdiegético"],
        correctAnswer: "Extradiegético",
        explanation: "El acto de narración inicial y omnisciente siempre es extradiegético porque está fuera de los acontecimientos dramáticos habitados por los personajes.",
        conceptualCategory: "niveles"
      }
    },
    200: {
      easy: {
        id: "n_200_e",
        category: "Niveles Narrativos",
        value: 200,
        difficulty: 1,
        question: "La 'historia dentro de la historia' o caja china literaria, según Genette, se formaliza mediante la teoría de:",
        options: ["Los Niveles Narrativos", "El Tiempo de la Historia", "La Distancia Narrativa", "Los Motivos Temáticos"],
        correctAnswer: "Los Niveles Narrativos",
        explanation: "Los niveles narrativos explican la jerarquía de los actos enunciativos, partiendo del extradiegético (marco exterior), bajando al intradiegético (diégesis) y luego al metadiegético (relato de segundo grado).",
        conceptualCategory: "niveles"
      },
      medium: {
        id: "n_200_m",
        category: "Niveles Narrativos",
        value: 200,
        difficulty: 2,
        question: "[Transgresión] En Julio Cortázar (p. ej., 'Continuidad de los parques'), un lector es asesinado por el personaje de la novela que está leyendo. Este fenómeno formal se llama:",
        options: ["Metalepsis", "Mímesis", "Intertextualidad", "Anacronía analéptica"],
        correctAnswer: "Metalepsis",
        explanation: "La metalepsis es la rotura de la frontera entre niveles narrativos, en la que un elemento de un nivel entra físicamente o invade un nivel diferente.",
        conceptualCategory: "niveles"
      },
      hard: {
        id: "n_200_h",
        category: "Niveles Narrativos",
        value: 200,
        difficulty: 3,
        question: "Si el narrador primario (extradiegético) cede la voz a un nuevo narrador intradiegético, y este a su vez cede la voz a otro, el relato de este último de tercer grado reside en el nivel:",
        options: ["Metadiegético", "Meta-metadiegético", "Adiegético", "Deuterodiegético"],
        correctAnswer: "Meta-metadiegético",
        explanation: "Cada nivel implica un salto descendente de enunciación: Narrador Extradiegético -> Personaje Intradiegético -> Relato Metadiegético -> Relato secundario Meta-metadiegético.",
        conceptualCategory: "niveles"
      }
    },
    300: {
      easy: {
        id: "n_300_e",
        category: "Niveles Narrativos",
        value: 300,
        difficulty: 2,
        question: "¿Qué relación tiene el nivel metadiegético con el intradiegético?",
        options: [
          "El primero contiene físicamente al segundo.",
          "El de nivel metadiegético está subordinado enunciativamente al emisor intradiegético.",
          "No hay diferencias gramaticales ni sintácticas.",
          "El metadiegético ocurre en el futuro de la diégesis."
        ],
        correctAnswer: "El de nivel metadiegético está subordinado enunciativamente al emisor intradiegético.",
        explanation: "El relato metadiegético depende del acto de enunciación de un personaje (intradiegético) que toma la voz para relatar a sus pares.",
        conceptualCategory: "niveles"
      },
      medium: {
        id: "n_300_m",
        category: "Niveles Narrativos",
        value: 300,
        difficulty: 3,
        question: "¿Cuál de las siguientes situaciones literarias representa una 'metalepsis descendente'?",
        options: [
          "Un personaje que reza en un altar a sus ancestros históricos.",
          "Un narrador extradiegético que finge de pronto intervenir en la escena para detener la caída de un personaje de su propia novela.",
          "La lectura pasiva de una carta de amor.",
          "La muerte accidental de un protagonista al inicio de la diégesis."
        ],
        correctAnswer: "Un narrador extradiegético que finge de pronto intervenir en la escena para detener la caída de un personaje de su propia novela.",
        explanation: "La metalepsis descendente es la intromisión del narrador/autor (nivel superior) en el universo de la diégesis de sus personajes (nivel inferior).",
        conceptualCategory: "niveles"
      },
      hard: {
        id: "n_300_h",
        category: "Niveles Narrativos",
        value: 300,
        difficulty: 4,
        question: "Genette clasifica las relaciones funcionales entre el relato metadiegético y el primer relato en tres categorías: explicativa, temática (analogía/contraste) y:",
        options: [
          "Monomítica",
          "Persuasiva o distractiva (por acción directa en el nivel primero)",
          "Anacrónica dialéctica",
          "Interpretable"
        ],
        correctAnswer: "Persuasiva o distractiva (por acción directa en el nivel primero)",
        explanation: "La tercera función es la de obstrucción o persuasión, donde el hecho de contar la historia metadiegética tiene un impacto de retraso o negociación directo en el nivel intradiegético (como Sherezade ganando un día más de vida).",
        conceptualCategory: "niveles"
      }
    },
    400: {
      easy: {
        id: "n_400_e",
        category: "Niveles Narrativos",
        value: 400,
        difficulty: 3,
        question: "En Don Quijote, el sabio Cide Hamete Benengeli es el historiador al que Cervantes atribuye la crónica del hidalgo. ¿En qué nivel narrativo opera Cide Hamete como emisor de la crónica principal?",
        options: ["Intradiegético", "Extradiegético", "Metadiegético", "Extra-intradiegético simultáneo"],
        correctAnswer: "Metadiegético",
        explanation: "Puesto que el narrador de Cervantes (extradiegético) traduce e inserta la crónica escrita por Cide Hamete, esta crónica secundaria actúa como un relato metadiegético dentro del marco de la novela.",
        conceptualCategory: "niveles"
      },
      medium: {
        id: "n_400_m",
        category: "Niveles Narrativos",
        value: 400,
        difficulty: 4,
        question: "Cuando un relato de un nivel metadiegético contradice conceptual y cronológicamente la realidad histórica expuesta en el nivel de origen, Genette cataloga este recurso literario como:",
        options: ["Metadiégesis apócrifa o pseudodiegética", "Focalización cero de alteridad", "Anacronía elíptica", "Prolepsis subversiva"],
        correctAnswer: "Metadiégesis apócrifa o pseudodiegética",
        explanation: "El relato metadiegético que subvierte o contradice las premisas ontológicas y cronológicas de la diégesis primaria de donde brota es denominado un relato pseudodiegético.",
        conceptualCategory: "niveles"
      },
      hard: {
        id: "n_400_h",
        category: "Niveles Narrativos",
        value: 400,
        difficulty: 5,
        question: "Se tiene un metarrelato que repite exactamente los mismos sucesos del relato primero, de manera idéntica pero alterando el desenlace del protagonista. Según las funciones de Genette, ¿cuál es la denominación funcional de este nivel subordinado?",
        options: [
          "Función temática o analógica (Relato especular tipo mise en abyme)",
          "Función persuasiva asíncrona",
          "Función de metalepsis atenuante",
          "Explicación adegética"
        ],
        correctAnswer: "Función temática o analógica (Relato especular tipo mise en abyme)",
        explanation: "Se trata de la función analógica o temática, donde el relato metadiegético ejerce un espejo o 'mise en abyme' (puesta en abismo) respecto al destino del personaje primario.",
        conceptualCategory: "niveles"
      }
    },
    500: {
      easy: {
        id: "n_500_e",
        category: "Niveles Narrativos",
        value: 500,
        difficulty: 4,
        question: "El concepto de 'mise en abyme' (puesta en abismo) fue acuñado por André Gide, pero Genette lo formaliza dentro de los niveles narrativos como:",
        options: [
          "Un error del narrador heterodiegético",
          "Una subordinación temática duplicativa del relato metadiegético",
          "Una metalepsis de corte autorreferencial",
          "Un sumario de frecuencia indeterminada"
        ],
        correctAnswer: "Una subordinación temática duplicativa del relato metadiegético",
        explanation: "Genette define formalmente la mise en abyme como un caso extremo de relación temática, donde el relato metadiegético repite a menor escala el macrocontenido de la diégesis primaria.",
        conceptualCategory: "niveles"
      },
      medium: {
        id: "n_500_m",
        category: "Niveles Narrativos",
        value: 500,
        difficulty: 5,
        question: "Cuando un autor ficticio escribe una autobiografía falsa y luego un crítico inventado publica notas al pie discutiendo la veracidad de dicho texto, los comentarios de las notas al pie corresponden a qué nivel jerárquico:",
        options: ["Nivel metadiegético con función reflexiva", "Nivel extradiegético reconstructivo", "Nivel paratextual en colisión dialéctica de nivel", "Nivel adiegético síncrono"],
        correctAnswer: "Nivel metadiegético con función reflexiva",
        explanation: "Las notas al pie actúan como una glosa o comentario secundario, constituyendo un nuevo nivel de discurso subordinado (metadiegético) sobre la diégesis ficticia original.",
        conceptualCategory: "niveles"
      },
      hard: {
        id: "n_500_h",
        category: "Niveles Narrativos",
        value: 500,
        difficulty: 5,
        question: "Si analizamos teóricamente una paradoja de bucle temporal cerrado donde el protagonista viaja al pasado y se convierte en el autor anónimo del diario que él mismo leyó de niño para poder viajar en el tiempo. Según la jerarquía de niveles enunciativos de Genette, esto es un colapso ontológico que resulta de:",
        options: [
          "Una metalepsis circular recursiva infinita",
          "Una prolepsis de frecuencia iterativa",
          "Una alteración por paralipsis temporal externa",
          "Un relato heterodiegético devenido en asíncrono autodiegético"
        ],
        correctAnswer: "Una metalepsis circular recursiva infinita",
        explanation: "El sujeto es simultáneamente autor (extradiegético) y personaje (intradiegético) de un texto que él mismo produce, cruzando las barreras de nivel en un ciclo perpetuo de metalepsis recursiva circular.",
        conceptualCategory: "niveles"
      }
    }
  },
  "Anacronías y Tiempo": {
    100: {
      easy: {
        id: "t_100_e",
        category: "Anacronías y Tiempo",
        value: 100,
        difficulty: 1,
        question: "¿Cómo llama Gérard Genette a la discordancia temporal entre el orden en que suceden los hechos en la historia y el orden en que se cuentan en el relato?",
        options: ["Anacronía", "Anáfora", "Analepsis", "Prolepsis"],
        correctAnswer: "Anacronía",
        explanation: "La anacronía es el término genérico para cualquier discordancia entre el tiempo cronológico de la historia y el tiempo de su exposición discursiva.",
        conceptualCategory: "tiempo"
      },
      medium: {
        id: "t_100_m",
        category: "Anacronías y Tiempo",
        value: 100,
        difficulty: 2,
        question: "¿Cuál es el término técnico de Genette para una retrospección o salto al pasado en el relato?",
        options: ["Prolepsis", "Analepsis", "Elipsis", "Isocronía"],
        correctAnswer: "Analepsis",
        explanation: "La analepsis (término helénico preferido por Genette frente a 'flashback') es toda evocación a posteriori de un acontecimiento anterior al punto de la historia en que se halla el relato.",
        conceptualCategory: "tiempo"
      },
      hard: {
        id: "t_100_h",
        category: "Anacronías y Tiempo",
        value: 100,
        difficulty: 3,
        question: "Un salto temporal hacia el futuro en el relato (anticipación de acontecimientos) se conoce en narratología como:",
        options: ["Analepsis", "Prolepsis", "Elipsis", "Singulativo"],
        correctAnswer: "Prolepsis",
        explanation: "La prolepsis (flashforward) es cualquier maniobra narrativa que consista en anticipar o evocar un suceso posterior al momento temporal en que se desenvuelve el relato principal.",
        conceptualCategory: "tiempo"
      }
    },
    200: {
      easy: {
        id: "t_200_e",
        category: "Anacronías y Tiempo",
        value: 200,
        difficulty: 1,
        question: "Cuando un autor simplemente omite un periodo de tiempo en el relato (p. ej., 'Diez años pasaron en silencio'), está utilizando una:",
        options: ["Pausa", "Escena", "Elipsis", "Sumario"],
        correctAnswer: "Elipsis",
        explanation: "La elipsis es el grado máximo de aceleración temporal: el tiempo de la historia avanza, pero el tiempo del discurso o relato es cero (TR = 0, TH > 0).",
        conceptualCategory: "tiempo"
      },
      medium: {
        id: "t_200_m",
        category: "Anacronías y Tiempo",
        value: 200,
        difficulty: 2,
        question: "Genette analiza la 'Duración' del relato comparando el tiempo de la historia (TH) con el del relato (TR). Si el relato se detiene para hacer una descripción minuciosa sin que ocurran acciones, estamos ante una:",
        options: ["Pausa descriptiva", "Elipsis", "Escena dramática", "Sumario denso"],
        correctAnswer: "Pausa descriptiva",
        explanation: "La pausa se da cuando el relato dedica tiempo de discurso a la descripción, mientras el tiempo de la diégesis está congelado (TR > 0, TH = 0).",
        conceptualCategory: "tiempo"
      },
      hard: {
        id: "t_200_h",
        category: "Anacronías y Tiempo",
        value: 200,
        difficulty: 3,
        question: "Distinga teóricamente entre la analepsis 'heterodiegética' y la 'homodiegética' según Genette. La homodiegética se define por:",
        options: [
          "Contar un suceso del pasado que trata sobre un personaje diferente al protagonista actual.",
          "Verter hacia el pasado contenido que pertenece a la línea de vida del mismo personaje focalizador.",
          "Omitir el pasado del antagonista de forma sistemática.",
          "Fugarse del nivel extradiegético original"
        ],
        correctAnswer: "Verter hacia el pasado contenido que pertenece a la línea de vida del mismo personaje focalizador.",
        explanation: "La analepsis es homodiegética cuando se enfoca en la historia existencial del mismo personaje-objeto de la narración en curso (el mismo 'hilo' de la historia).",
        conceptualCategory: "tiempo"
      }
    },
    300: {
      easy: {
        id: "t_300_e",
        category: "Anacronías y Tiempo",
        value: 300,
        difficulty: 2,
        question: "¿Qué es un 'relato iterativo' según la conceptualización que propone Gérard Genette sobre la Frecuencia?",
        options: [
          "Contar una sola vez lo que sucedió una sola vez.",
          "Contar muchas veces lo que ocurrió muchas veces.",
          "Contar una sola vez lo que sucedió muchas veces (p. ej., 'Todos los domingos íbamos a misa').",
          "Contar muchas veces lo que ocurrió una sola vez."
        ],
        correctAnswer: "Contar una sola vez lo que sucedió muchas veces (p. ej., 'Todos los domingos íbamos a misa').",
        explanation: "El relato iterativo condensa bajo una sola formulación recurrente un conjunto de sucesos idénticos repetidos en el tiempo (p. ej., rutinas o costumbres).",
        conceptualCategory: "tiempo"
      },
      medium: {
        id: "t_300_m",
        category: "Anacronías y Tiempo",
        value: 300,
        difficulty: 3,
        question: "Si un relato narra cinco veces, desde perspectivas distintas, un único y mismo choque de trenes ocurrido una sola vez en la realidad ficcional, ¿qué frecuencia tiene?",
        options: ["Relato Singulativo", "Relato Iterativo", "Relato Repetitivo", "Relato Alternado"],
        correctAnswer: "Relato Repetitivo",
        explanation: "El relato repetitivo ocurre cuando se relata un número múltiple de veces (n TR) aquello que acaeció una sola vez en la historia (1 TH).",
        conceptualCategory: "tiempo"
      },
      hard: {
        id: "t_300_h",
        category: "Anacronías y Tiempo",
        value: 300,
        difficulty: 4,
        question: "Analicemos los términos 'alcance' y 'amplitud' de una anacronía. ¿Qué mide el 'alcance'?",
        options: [
          "La duración cronológica de la anacronía (amplitud del tiempo evocado).",
          "La distancia temporal que separa el momento de ruptura del punto presente de la diégesis.",
          "La cantidad de páginas físicas dedicadas al flashforward.",
          "La cantidad de personajes afectados por la alteración modal."
        ],
        correctAnswer: "La distancia temporal que separa el momento de ruptura del punto presente de la diégesis.",
        explanation: "El alcance (portée) es la distancia histórica que nos aleja del punto del presente narrativo (p. ej., viajar 20 años atrás). La amplitud (amplitude) es el lapso o duración del suceso evocado (p. ej., relatar lo que duró una tarde).",
        conceptualCategory: "tiempo"
      }
    },
    400: {
      easy: {
        id: "t_400_e",
        category: "Anacronías y Tiempo",
        value: 400,
        difficulty: 3,
        question: "Cuando la duración del discurso equivale idénticamente a la de los acontecimientos en la historia (p. ej., en diálogos fluidos sin cortes), se produce un tipo de velocidad llamado:",
        options: ["Sumario", "Elipsis", "Pausa", "Escena"],
        correctAnswer: "Escena",
        explanation: "La escena (habitualmente en forma de diálogo) genera una isocronía aproximada entre el tiempo de lectura/discurso y el tiempo representado de la acción (TR ≈ TH).",
        conceptualCategory: "tiempo"
      },
      medium: {
        id: "t_400_m",
        category: "Anacronías y Tiempo",
        value: 400,
        difficulty: 4,
        question: "¿Cómo se llama una analepsis que evoca acontecimientos anteriores al punto de inicio cronológico absoluto de la diégesis principal de la obra?",
        options: ["Analepsis Externa", "Analepsis Interna", "Analepsis Mixta", "Analepsis Completiva"],
        correctAnswer: "Analepsis Externa",
        explanation: "Una analepsis es externa cuando su alcance queda enteramente fuera del marco temporal que delimita la diégesis matriz (p. ej., contar la infancia profunda de un héroe cuya novela empieza a sus 50 años).",
        conceptualCategory: "tiempo"
      },
      hard: {
        id: "t_400_h",
        category: "Anacronías y Tiempo",
        value: 400,
        difficulty: 5,
        question: "¿Cuál es la tipología y funcionamiento de una 'analepsis completiva' (o elipsis retrospectiva) de acuerdo a las categorizaciones micro-generativas de Genette?",
        options: [
          "Sirve para llenar un vacío o elipsis que se dejó anteriormente en el transcurso del relato, recuperando información vital para comprender la escena actual.",
          "Es un tipo de analepsis que ocurre en el futuro de los personajes.",
          "Consiste en saltar al pasado pero solo para describir los pensamientos inánimes del antagonista.",
          "Es la analepsis que no tiene alcance ni amplitud definidos."
        ],
        correctAnswer: "Sirve para llenar un vacío o elipsis que se dejó anteriormente en el transcurso del relato, recuperando información vital para comprender la escena actual.",
        explanation: "La analepsis completiva o elipsis retrospectiva recupera un vacío de información que se omitió en un punto anterior de la historia, dándole sentido completo tardíamente (p. ej., revelar el trauma secreto de un personaje).",
        conceptualCategory: "tiempo"
      }
    },
    500: {
      easy: {
        id: "t_500_e",
        category: "Anacronías y Tiempo",
        value: 500,
        difficulty: 4,
        question: "En un 'sumario' literario (o resumen), el comportamiento de la velocidad temporal en la fórmula de Genette se expresa mediante la relación:",
        options: ["TR = 0, TH > 0", "TR > TH", "TR < TH", "TR = TH = ∞"],
        correctAnswer: "TR < TH",
        explanation: "En el sumario, el tiempo de relato/discurso es significativamente menor que el tiempo histórico que condensa (p. ej., resumir un año entero de batallas en un par de oraciones o párrafos), acelerando el relato.",
        conceptualCategory: "tiempo"
      },
      medium: {
        id: "t_500_m",
        category: "Anacronías y Tiempo",
        value: 500,
        difficulty: 5,
        question: "Cuando una anacronía (ya sea prolepsis o analepsis) irrumpe en el relato principal pero sus fechas cronológicas colisionan con el transcurso de los sucesos circundantes de forma imposible, Genette habla de una anacronía de tipo:",
        options: ["Heterocrónica", "Acronía o asincronía absoluta", "Isocrónica degenerativa", "Anacronía mixta completiva"],
        correctAnswer: "Acronía o asincronía absoluta",
        explanation: "La acronía pura ocurre cuando se desvincula radicalmente el tiempo representado de cualquier coordenada temporal o secuencial respecto al relato base, volviéndose atemporal o incrustado de manera imposible.",
        conceptualCategory: "tiempo"
      },
      hard: {
        id: "t_500_h",
        category: "Anacronías y Tiempo",
        value: 500,
        difficulty: 5,
        question: "Se presenta un relato donde la narración inicia in media res. Al cabo de 10 páginas, se inicia una analepsis para recuperar los antecedentes de la situación de partida. No obstante, dentro de esa misma analepsis, ocurre una prolepsis que anticipa lo que sucederá 5 años después de que concluya la novela entera. ¿Cómo define formalmente Genette a esta anacronía secundaria incrustada?",
        options: [
          "Prolepsis interna-externa de segundo grado sobre analepsis de primer grado",
          "Analepsis pro-temporal de rango extradiegético",
          "Metalepsis cronológica de alcance ilimitado",
          "Acronía iterativa síncrona"
        ],
        correctAnswer: "Prolepsis interna-externa de segundo grado sobre analepsis de primer grado",
        explanation: "La prolepsis se origina dentro del marco de la analepsis (por ende, de segundo grado o metatemporal). Al anticipar hechos que quedan fuera del marco final de la historia de la novela, califica formalmente como una prolepsis externa para el relato principal, y es interna-externa porque su rango parte de la retrospección actual.",
        conceptualCategory: "tiempo"
      }
    }
  },
  "Análisis Pro": {
    100: {
      easy: {
        id: "a_100_e",
        category: "Análisis Pro",
        value: 100,
        difficulty: 1,
        question: "En 'La Metamorfosis' de Kafka, el narrador está en tercera persona narrando con profunda exactitud los miedos, la resignación y sensaciones corporales de Gregorio Samsa, sin acceder a otros. El Modo es:",
        options: ["Focalización Cero", "Focalización Interna Fija", "Focalización Externa", "Focalización Variable"],
        correctAnswer: "Focalización Interna Fija",
        explanation: "Adopta estrictamente y de forma constante la perspectiva interna del protagonista, Gregorio Samsa, a pesar de usar la tercera persona gramatical.",
        conceptualCategory: "analisis"
      },
      medium: {
        id: "a_100_m",
        category: "Análisis Pro",
        value: 100,
        difficulty: 2,
        question: "En 'El llano en llamas' de Juan Rulfo, abundan narradores campesinos que rememoran la revolución de la que hicieron parte, hablando desde su humilde y sesgada visión local sin conocer el desenlace histórico. Estos narradores son:",
        options: ["Extradiegéticos heterodiegéticos", "Intradiegéticos autodiegéticos (u homodiegéticos)", "Metadiegéticos puros de focalización externa", "Metalépticos"],
        correctAnswer: "Intradiegéticos autodiegéticos (u homodiegéticos)",
        explanation: "Son personajes insertos en la acción (homodiegéticos/autodiegéticos) que hablan dentro de los acontecimientos del universo rulfiano (intradiegéticos).",
        conceptualCategory: "analisis"
      },
      hard: {
        id: "a_100_h",
        category: "Análisis Pro",
        value: 100,
        difficulty: 3,
        question: "En el inicio de 'Cien años de soledad': 'Muchos años después, frente al pelotón de fusilamiento, el coronel Aureliano Buendía había de recordar aquella tarde remota...'. ¿Qué recurso cronológico sofisticado abre la novela?",
        options: [
          "Un sumario de frecuencia repetitiva.",
          "Una elipsis retrospectiva combinada con pausa descriptiva.",
          "Un triple salto temporal que contiene una prolepsis seguida de una analepsis.",
          "Una acronía circular."
        ],
        correctAnswer: "Un triple salto temporal que contiene una prolepsis seguida de una analepsis.",
        explanation: "El narrador abre el presente en un futuro conjetural ('Muchos años después' -> prolepsis) desde el cual se evoca el pasado seminal de Macondo ('había de recordar aquella tarde remota...' -> analepsis), entrelazando las anacronías de forma magistral.",
        conceptualCategory: "analisis"
      }
    },
    200: {
      easy: {
        id: "a_200_e",
        category: "Análisis Pro",
        value: 200,
        difficulty: 1,
        question: "Si una novela empieza con un prólogo donde el 'autor real explícito' cuenta cómo se encontró un manuscrito en un baúl, y los capítulos de la novela son ese manuscrito, la novela en sí es de nivel:",
        options: ["Metadiegético", "Intradiegético", "Extradiegético", "Metaléptico"],
        correctAnswer: "Metadiegético",
        explanation: "El texto encontrado es una diégesis de segundo nivel, naciendo de un acto enunciativo inicial (el prólogo). Por ende, representa un relato metadiegético.",
        conceptualCategory: "analisis"
      },
      medium: {
        id: "a_200_m",
        category: "Análisis Pro",
        value: 200,
        difficulty: 2,
        question: "En 'La Odisea', Homero narra las hazañas en general (narrador principal), pero en los libros IX a XII el propio Ulises toma la palabra en la corte de Alcínoo para contar sus propios viajes pasados. ¿Cómo clasifica Genette este cambio de narración?",
        options: [
          "Ulises es un narrador intradiegético-homodiegético que emite un relato metadiegético.",
          "Ulises comete una metalepsis de nivel superior extradiegético.",
          "Se trata de una focalización externa con paralipsis del autor.",
          "Es un cambio hacia un relato repetitivo acrónico."
        ],
        correctAnswer: "Ulises es un narrador intradiegético-homodiegético que emite un relato metadiegético.",
        explanation: "Ulises, personaje del relato principal (intradiegético), se convierte en narrador de su propia historia pasada (homodiegético), emitiendo una narración que se sitúa a nivel secundario (metadiegético).",
        conceptualCategory: "analisis"
      },
      hard: {
        id: "a_200_h",
        category: "Análisis Pro",
        value: 200,
        difficulty: 3,
        question: "Considere el cuento 'Las babas del diablo' de Cortázar (base de Blow-Up). El narrador empieza diciendo: 'Nunca se sabrá cómo contar esto, si en primera persona o en segunda, usando la tercera del plural o inventando continuamente formas...'. ¿Qué función del narrador predomina en este fragmento?",
        options: ["Función ideológica", "Función testimonial", "Función metanarrativa o de control", "Función de mímesis pragmática"],
        correctAnswer: "Función metanarrativa o de control",
        explanation: "Predomina la discusión técnica sobre las decisiones lingüísticas, las personas discursivas y la propia dificultad formal de enunciar la obra: es metanarrativa pura.",
        conceptualCategory: "analisis"
      }
    },
    300: {
      easy: {
        id: "a_300_e",
        category: "Análisis Pro",
        value: 300,
        difficulty: 2,
        question: "En una obra literaria, el narrador interrumpe para describir la heráldica del escudo familiar del protagonista durante 3 páginas, congelando completamente toda acción dramática. Esta velocidad es una:",
        options: ["Escena", "Sumario", "Elipsis", "Pausa descriptiva"],
        correctAnswer: "Pausa descriptiva",
        explanation: "La acción narrativa se detiene por completo (Tiempo de Historia = 0), mientras que el discurso explicativo descriptivo prosigue durante páginas (Tiempo de Relato > 0).",
        conceptualCategory: "analisis"
      },
      medium: {
        id: "a_300_m",
        category: "Análisis Pro",
        value: 300,
        difficulty: 3,
        question: "En 'Las ruinas circulares' de Borges, un hombre sueña a otro para descubrir al final de la historia que él mismo es solo un sueño soñado por otro mago. Desde los niveles narrativos de Genette, esto ilustra de manera alegórica y formal:",
        options: [
          "Una elipsis iterativa con focalización cero variable",
          "Una mise en abyme de niveles ontológicos mediante metalepsis implícita",
          "Un relato heterodiegético extradiegético asíncrono",
          "Un paralepsis de grado dramático"
        ],
        correctAnswer: "Una mise en abyme de niveles ontológicos mediante metalepsis implícita",
        explanation: "La revelación de que el creador del nivel primario (intradiegético) es a su vez una criatura soñada (metadiegética) expone una mise en abyme fractal donde se traspasan las jerarquías lógicas narrativas mediante metalepsis implícita.",
        conceptualCategory: "analisis"
      },
      hard: {
        id: "a_300_h",
        category: "Análisis Pro",
        value: 300,
        difficulty: 4,
        question: "Leemos en 'Aura' de Carlos Fuentes: 'Lees ese anuncio: una oferta de esa naturaleza no se hace todos los días. Lees y relees el aviso. Parece dirigido a ti, a nadie más...'. Analice formalmente el Modo y la Voz de esta obra según Genette:",
        options: [
          "Voz heterodiegética extradiegética en modo focalización externa restrictiva",
          "Voz homodiegética (focalizador implícito) en nivel intradiegético con apelación conativa de segunda persona gramatical como máscara del Yo",
          "Focalización cero asíncrona en nivel metadiegético de segundo grado",
          "Metalepsis homóloga pura de grado conativo"
        ],
        correctAnswer: "Voz homodiegética (focalizador implícito) en nivel intradiegético con apelación conativa de segunda persona gramatical como máscara del Yo",
        explanation: "La segunda persona ('Lees') en Aura actúa como una máscara reflexiva del 'Yo' (Felipe Montero, homodiegético en la diégesis principal), donde la focalización es fuertemente interna y se explota continuamente el canal conativo/vocal.",
        conceptualCategory: "analisis"
      }
    },
    400: {
      easy: {
        id: "a_400_e",
        category: "Análisis Pro",
        value: 400,
        difficulty: 3,
        question: "En 'Crónica de una muerte anunciada' de Gabriel García Márquez, la primera frase de la novela revela que Santiago Nasar va a morir esa misma mañana. ¿Por qué esta prolepsis masiva no arruina la tensión de la obra?",
        options: [
          "Porque es una prolepsis externa cuyo fin consiste en centrar la tensión en la reconfiguración retrospección de los hechos (el cómo y por qué).",
          "Porque el narrador comete una paralipsis temporal y olvida de qué murió.",
          "Porque ocurre en el nivel metadiegético y carece de peso.",
          "Es un error; la novela carece de anacronías funcionales."
        ],
        correctAnswer: "Porque es una prolepsis externa cuyo fin consiste en centrar la tensión en la reconfiguración retrospección de los hechos (el cómo y por qué).",
        explanation: "Al anticipar de entrada el desenlace fatal, la prolepsis es externa y reorienta el interés del lector del '¿qué pasará?' al '¿cómo llegó a suceder?' a través de las analepsis completivas reconstructivas que componen la diégesis.",
        conceptualCategory: "analisis"
      },
      medium: {
        id: "a_400_m",
        category: "Análisis Pro",
        value: 400,
        difficulty: 4,
        question: "En la novela 'Rayuela' de Julio Cortázar, se puede leer conforme a un 'Tablero de dirección' provisto por el autor, saltando de capítulos ordenados linealmente a fragmentos prescindibles. Desde la perspectiva de Genette, el orden temporal resultante es:",
        options: ["Anacronía fija estructural", "Focalización cero de alteridad variable", "Acronía o asincronía puramente selectiva o multilineal", "Frecuencia iterativa degradada"],
        correctAnswer: "Acronía o asincronía puramente selectiva o multilineal",
        explanation: "Al quedar el orden secuencial en manos de la trayectoria seleccionada por el lector (saltando en desorden cronológico absoluto), se produce un plano de acronía o asincronía estructural total e interactiva en la diégesis.",
        conceptualCategory: "analisis"
      },
      hard: {
        id: "a_400_h",
        category: "Análisis Pro",
        value: 400,
        difficulty: 5,
        question: "Analicemos una pieza de metaficción: Un autor ficticio llamado X escribe sobre su alter ego Y, diciendo que Y está escribiendo una novela del autor X. Sin embargo, en el capítulo final se devela que un perro que pasaba por la calle en el capítulo 1 es en realidad el demiurgo y narrador heterodiegético absoluto que imaginaba a X e Y de forma omnisciente en focalización cero. ¿Qué violaciones teóricas de Genette acontecen?",
        options: [
          "Metalepsis recíproca de nivel extradiegético-intradiegético colapsada tardíamente por focalización variable no autorizada",
          "Paralepsis subjetiva iterativa con elipsis externa múltiple",
          "Extradiegética pseudodiegética pura de frecuencia singulativa",
          "Ninguna; es una composición clásica de isocronía del relato vanguardista"
        ],
        correctAnswer: "Metalepsis recíproca de nivel extradiegético-intradiegético colapsada tardíamente por focalización variable no autorizada",
        explanation: "El autor X y personaje Y se inventan recíprocamente constituyendo una metalepsis mutua que rompe las fronteras de rango extradiegético/intradiegético, y la intrusión final del perro que asume la voz absoluta reorganiza retroactivamente la procedencia modal y vocal de toda la información previa.",
        conceptualCategory: "analisis"
      }
    },
    500: {
      easy: {
        id: "a_500_e",
        category: "Análisis Pro",
        value: 500,
        difficulty: 4,
        question: "En 'La muerte de Artemio Cruz' de Carlos Fuentes, el relato alterna pronombres gramaticales: Yo (Artemio anciano moribundo), Tú (su conciencia poética introspectiva), Él (sus recuerdos objetivos chronológicos). ¿Cómo se explica el Modo y la Duración según Genette?",
        options: [
          "Focalización interna fija con elipsis retrospectivas sistemáticas y modulación de focalización variable asíncrona.",
          "Focalización cero desarticulada por pausas metanarrativas duras.",
          "Sumario de frecuencia iterativa única.",
          "Metalepsis del autor de grado extradiegético puro."
        ],
        correctAnswer: "Focalización interna fija con elipsis retrospectivas sistemáticas y modulación de focalización variable asíncrona.",
        explanation: "La obra permanece en una perspectiva estrictamente interna (el moribundo Artemio, sus recuerdos y su psique), y el orden temporal se deconstruye mediante saltos retrospectivos (analepsis homodiegéticas) que reconstruyen sistemáticamente su vida.",
        conceptualCategory: "analisis"
      },
      medium: {
        id: "a_500_m",
        category: "Análisis Pro",
        value: 500,
        difficulty: 5,
        question: "En la célebre novela 'Pedro Páramo' de Juan Rulfo, Juan Preciado llega a Comala para buscar a su padre, conversa con los habitantes y finalmente descubrimos que él y sus interlocutores están todos muertos, y que las voces flotantes de recuerdos se entrelazan debajo de la tierra. ¿Cómo clasifica Genette formalmente la procedencia enunciativa y el tiempo de este relato?",
        options: [
          "Voz heterodiegética extradiegética acrónica pura",
          "Polifonía de voces homodiegéticas asíncronas operando en múltiples niveles metadiegéticos colapsados sin marco organizador",
          "Focalización cero de alcance infinito con iteración y escena regular",
          "Metalepsis conativa sistemática con sumario homológico"
        ],
        correctAnswer: "Polifonía de voces homodiegéticas asíncronas operando en múltiples niveles metadiegéticos colapsados sin marco organizador",
        explanation: "En Pedro Páramo, la narración lineal estalla. El narrador inicial (Juan Preciado, autodiegético en nivel intradiegético) muere a mitad de novela y susurra su relato a Dorotea en la tumba, mientras las almas en pena de Comala emergen aportando sus propios recuerdos subordinados (metadiegéticos) sin una cronología clara (acronía), colapsando las fronteras convencionales de voz y tiempo.",
        conceptualCategory: "analisis"
      },
      hard: {
        id: "a_500_h",
        category: "Análisis Pro",
        value: 500,
        difficulty: 5,
        question: "Considere el célebre microrrelato 'El dinosaurio' de Augusto Monterroso: 'Cuando despertó, el dinosaurio todavía estaba allí.' Analícese formalmente de acuerdo con el Tiempo (Duración y Orden) y el Modo según Gérard Genette. ¿Qué podemos deducir de su elipsis extrema?",
        options: [
          "Contiene una inmensa analepsis implícita de alcance y amplitud no especificados sugerida por la conjunción temporal y el adverbio 'todavía', operando en focalización externa o cero.",
          "Representa una pausa descriptiva debido a la escasez de verbos conjugados.",
          "Es un sumario de frecuencia repetitiva iterativa con metalepsis del narrador.",
          "Indica un relato puramente iterativo acrónico de grado autodiegético."
        ],
        correctAnswer: "Contiene una inmensa analepsis implícita de alcance y amplitud no especificados sugerida por la conjunción temporal y el adverbio 'todavía', operando en focalización externa o cero.",
        explanation: "El adverbio 'todavía' y la frase 'Cuando despertó' presuponen y evocan un pasado anterior prolongado en el cual el reptil ya residía en dicho espacio físico, sintetizado y elidido por el discurso en focalización externa o cero, abriendo un abismo interpretativo anacrónico.",
        conceptualCategory: "analisis"
      }
    }
  }
};

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_correct",
    title: "Primer Escaneo",
    description: "Responde correctamente tu primera pregunta narratológica.",
    condition: "1 respuesta correcta",
    icon: "Compass",
    unlocked: false
  },
  {
    id: "streak_3",
    title: "Eco de la Diégesis",
    description: "Alcanza una racha de 3 respuestas correctas seguidas.",
    condition: "Racha de 3 aciertos",
    icon: "Zap",
    unlocked: false
  },
  {
    id: "streak_5",
    title: "Focalización Precisa",
    description: "Alcanza una racha de 5 respuestas correctas seguidas.",
    condition: "Racha de 5 aciertos",
    icon: "Orbit",
    unlocked: false
  },
  {
    id: "expert_rank",
    title: "Analista Clínico",
    description: "Alcanza el rango de Analista en narratología.",
    condition: "Obtén 600 puntos",
    icon: "Award",
    unlocked: false
  },
  {
    id: "genette_master",
    title: "Discípulo del Elixir",
    description: "Alcanza el prestigioso nivel de Maestro Genette.",
    condition: "Obtén 2000 puntos",
    icon: "Crown",
    unlocked: false
  },
  {
    id: "clean_sweep_cat",
    title: "Anacronía Dominada",
    description: "Responde correctamente una pregunta de nivel 500 (Dificultad Máxima).",
    condition: "Acierta una pregunta de 500 pts",
    icon: "ShieldAlert",
    unlocked: false
  },
  {
    id: "no_mistakes_3",
    title: "Lector Infalible",
    description: "Completa 5 preguntas correctas con 100% de precisión y ningún fallo.",
    condition: "5 aciertos sin errores",
    icon: "Sparkles",
    unlocked: false
  }
];
