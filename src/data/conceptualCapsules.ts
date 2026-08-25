// Banco de Cápsulas Conceptuales Nativas (100% Offline) y Recursos Académicos
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)

export interface ConceptualCapsule {
  conceptTitle: string;
  category: 'Entorno Vivo' | 'Entorno Físico - Química' | 'Entorno Físico - Física' | 'Ciencia, Tecnología y Sociedad (CTS)' | 'Indagación Científica';
  definitionSummary: string;
  readingTechnique: string;
  commonIcfesTraps: string[];
  notebookTemplate: {
    title: string;
    conceptKey: string;
    keyQuestions: string[];
    evidencePrompt: string;
  };
  academicSearchQuery: string;
  wikipediaSlug: string;
}

export const CONCEPTUAL_CAPSULES: Record<string, ConceptualCapsule> = {
  entorno_vivo: {
    conceptTitle: 'Entorno Vivo: Biología Celular, Genética y Ecosistemas',
    category: 'Entorno Vivo',
    definitionSummary: 'Estudia la estructura y funcionamiento de los seres vivos a nivel molecular, celular, organísmico y ecosistémico. Comprende la fotosíntesis, la respiración celular, la transmisión de caracteres hereditarios (ADN y genética mendeliana), las relaciones tróficas y los mecanismos de adaptación y selección natural.',
    readingTechnique: 'Identifica el nivel de organización biológica del problema (célula, organismo, población o ecosistema). Rastrea el flujo de materia y energía en las redes tróficas y analiza las adaptaciones morfológicas o fisiológicas frente al medio ambiente.',
    commonIcfesTraps: [
      'Confundir respiración celular (mitocondria) con fotosíntesis (cloroplasto).',
      'Olvidar que en una cadena trófica la energía disponible disminuye un ~90% en cada nivel trófico sucesivo.',
      'Atribuir a la selección natural una "intención consciente" en vez de una supervivencia diferencial de variantes genéticas preexistentes.'
    ],
    notebookTemplate: {
      title: 'ANÁLISIS DE ENTORNO VIVO Y BIOLOGÍA',
      conceptKey: 'Nivel biológico, organelo/estructura, flujo de energía, adaptación y leyes de la herencia.',
      keyQuestions: [
        '¿Qué proceso fisiológico o ecológico está ocurriendo en el organismo o comunidad?',
        '¿Cómo interactúan las especies en la red trófica o nicho ecológico?',
        '¿Cuál es la base genética o celular que explica la respuesta observada?'
      ],
      evidencePrompt: 'Dibuja en tu cuaderno un esquema de la célula, red trófica o cruzamiento genético analizado.'
    },
    academicSearchQuery: 'ciencias naturales entorno vivo biologia celular ecosistemas genetica icfes',
    wikipediaSlug: 'Biolog%C3%ADa'
  },
  quimica: {
    conceptTitle: 'Entorno Físico: Química, Materia, Soluciones y Reacciones',
    category: 'Entorno Físico - Química',
    definitionSummary: 'Analiza la composición, estructura y propiedades de la materia, así como sus transformaciones a través de reacciones químicas. Incluye la ley de conservación de la materia, la estequiometría, el enlace químico, la solubilidad, el pH y las funciones de la química orgánica e inorgánica.',
    readingTechnique: 'Distingue entre cambios físicos (sin alteración molecular) y químicos (ruptura y formación de enlaces). En estequiometría, verifica siempre el balanceo de la ecuación química y las relaciones molares.',
    commonIcfesTraps: [
      'Confundir solubilidad máxima a una temperatura dada con la velocidad de disolución.',
      'Olvidar la ley de conservación de la masa (la masa total de reactivos es igual a la de productos en un sistema cerrado).',
      'Interpretar incorrectamente la escala de pH (valores menores a 7 son ácidos; valores mayores a 7 son básicos/alcalinos).'
    ],
    notebookTemplate: {
      title: 'ANÁLISIS DE ENTORNO FÍSICO - QUÍMICA',
      conceptKey: 'Ecuación balanceada, reactivos/productos, solubilidad, concentración y tipo de enlace.',
      keyQuestions: [
        '¿Es un cambio puramente físico o una reacción química?',
        '¿Qué relación molar o de masa se deduce de la ecuación química balanceada?',
        '¿Cómo influye la temperatura, presión o concentración en el sistema?'
      ],
      evidencePrompt: 'Escribe en tu cuaderno la ecuación química balanceada o la tabla de solubilidad con sus cálculos correspondientes.'
    },
    academicSearchQuery: 'ciencias naturales entorno fisico quimica reacciones estequiometria soluciones icfes',
    wikipediaSlug: 'Qu%C3%ADmica'
  },
  fisica: {
    conceptTitle: 'Entorno Físico: Cinemática, Dinámica, Energía y Circuitos',
    category: 'Entorno Físico - Física',
    definitionSummary: 'Estudia los principios fundamentales que rigen el movimiento, las fuerzas, la energía, el calor, las ondas y la electricidad. Se fundamenta en las Leyes de Newton, el principio de conservación de la energía mecánica, la termodinámica, la ley de Ohm y el comportamiento ondulatorio.',
    readingTechnique: 'Realiza siempre un diagrama de cuerpo libre (identificando vectores de fuerza: peso, normal, fricción, tensión) o un esquema del circuito/trayectoria. Relaciona las variables directas e inversamente proporcionales.',
    commonIcfesTraps: [
      'Confundir aceleración con velocidad (un objeto con velocidad constante tiene aceleración nula).',
      'Olvidar que en ausencia de fuerzas no conservativas (como la fricción), la energía mecánica total se conserva (Em = Ec + Ep).',
      'Confundir conexión en serie (misma corriente, se dividen voltajes) con conexión en paralelo (mismo voltaje, se dividen corrientes).'
    ],
    notebookTemplate: {
      title: 'ANÁLISIS DE ENTORNO FÍSICO - FÍSICA',
      conceptKey: 'Fuerzas netas, conservación de energía, variables cinemáticas y leyes de circuitos.',
      keyQuestions: [
        '¿Cuáles son las fuerzas que actúan sobre el cuerpo y cuál es la fuerza neta?',
        '¿Qué transformaciones de energía (cinética, potencial, térmica) tienen lugar?',
        '¿Cómo se relacionan las variables en la gráfica o modelo matemático?'
      ],
      evidencePrompt: 'Traza en tu cuaderno el diagrama de fuerzas o el esquema del circuito con las magnitudes vectoriales identificadas.'
    },
    academicSearchQuery: 'ciencias naturales entorno fisico mecanica ondas circuitos electricidad leyes newton icfes',
    wikipediaSlug: 'F%C3%ADsica'
  },
  cts: {
    conceptTitle: 'Ciencia, Tecnología y Sociedad (CTS): Impacto Ambiental y Sostenibilidad',
    category: 'Ciencia, Tecnología y Sociedad (CTS)',
    definitionSummary: 'Examina la interrelación entre los avances científicos y tecnológicos y sus implicaciones éticas, sociales, económicas y ambientales. Aborda temas críticos como el calentamiento global, el tratamiento y conservación del agua en la cuenca del Río Combeima (Tolima), la transición energética, la gestión de residuos y la biotecnología.',
    readingTechnique: 'Evalúa los costos y beneficios ambientales y sociales de una tecnología o intervención humana. Distingue entre datos empíricos contrastados y argumentos basados en intereses particulares.',
    commonIcfesTraps: [
      'Elegir soluciones tecnológicamente viables pero ecológicamente inviables o socialmente destructivas.',
      'Confundir efecto invernadero natural (vital para la vida en la Tierra) con calentamiento global antropogénico acelerado.',
      'Desconocer los principios de desarrollo sostenible y economía circular.'
    ],
    notebookTemplate: {
      title: 'ANÁLISIS DE CIENCIA, TECNOLOGÍA Y SOCIEDAD (CTS)',
      conceptKey: 'Impacto ambiental, huella ecológica, fuentes de energía y sostenibilidad socioeconómica.',
      keyQuestions: [
        '¿Cuál es el beneficio tecnológico y cuál es el impacto ecológico o social generado?',
        '¿Qué alternativas sostenibles mitigan la contaminación o degradación del recurso?',
        '¿Cómo se aplica esta problemática al contexto de Ibagué, Tolima o Colombia?'
      ],
      evidencePrompt: 'Formula en tu cuaderno una propuesta de mitigación ambiental basada en principios científicos sólidos.'
    },
    academicSearchQuery: 'ciencia tecnologia y sociedad impacto ambiental cambio climatico desarrollo sostenible icfes',
    wikipediaSlug: 'Ciencia,_tecnolog%C3%ADa_y_sociedad'
  },
  indagacion: {
    conceptTitle: 'Indagación Científica: Metodología, Variables y Diseño Experimental',
    category: 'Indagación Científica',
    definitionSummary: 'Comprende la capacidad para plantear preguntas científicamente investigables, formular hipótesis fundamentadas, identificar variables independientes, dependientes y de control, interpretar tablas y gráficas de datos, y extraer conclusiones basadas en evidencias experimentales.',
    readingTechnique: 'Ubica la pregunta de investigación o hipótesis del científico. Identifica con precisión qué variable se manipula (independiente), qué se mide (dependiente) y qué factores se mantienen constantes (control) para garantizar la validez del experimento.',
    commonIcfesTraps: [
      'Confundir correlación estadística con causalidad directa sin haber controlado las variables intervinientes.',
      'Seleccionar conclusiones generales que van más allá del rango de datos medidos en el experimento.',
      'Ignorar la necesidad de un grupo testigo o control para contrastar el efecto del tratamiento.'
    ],
    notebookTemplate: {
      title: 'ANÁLISIS DE INDAGACIÓN Y DISEÑO EXPERIMENTAL',
      conceptKey: 'Pregunta problema, hipótesis, variable independiente, dependiente, controles y conclusiones.',
      keyQuestions: [
        '¿Cuál es la hipótesis que los investigadores desean poner a prueba?',
        '¿Cuáles son las variables independiente, dependiente y las variables de control?',
        '¿Qué tendencia demuestran los datos y qué conclusión respaldan con certeza?'
      ],
      evidencePrompt: 'Registra en tu cuaderno la tabla de variables y la conclusión justificada con datos numéricos.'
    },
    academicSearchQuery: 'indagacion cientifica metodo cientifico variables diseno experimental icfes',
    wikipediaSlug: 'M%C3%A9todo_cient%C3%ADfico'
  }
};

export function getCapsuleForQuestion(component: string = '', title: string = '', grade: number = 7): ConceptualCapsule {
  const lowerComp = component.toLowerCase();
  const lowerTitle = title.toLowerCase();

  if (lowerComp.includes('cts') || lowerComp.includes('sociedad') || lowerComp.includes('ambiental') || lowerTitle.includes('contaminaci') || lowerTitle.includes('recicl') || lowerTitle.includes('combeima') || lowerTitle.includes('energia')) {
    return CONCEPTUAL_CAPSULES.cts;
  }
  if (lowerComp.includes('indagaci') || lowerComp.includes('experimento') || lowerTitle.includes('experimento') || lowerTitle.includes('investigaci') || lowerTitle.includes('hipotesis') || lowerTitle.includes('variable')) {
    return CONCEPTUAL_CAPSULES.indagacion;
  }
  if (lowerComp.includes('quimic') || lowerComp.includes('materia') || lowerComp.includes('reaccion') || lowerComp.includes('soluci') || lowerTitle.includes('solubilidad') || lowerTitle.includes('ph') || lowerTitle.includes('acido') || lowerTitle.includes('atomo') || lowerTitle.includes('quimic')) {
    return CONCEPTUAL_CAPSULES.quimica;
  }
  if (lowerComp.includes('fisic') || lowerTitle.includes('fuerza') || lowerTitle.includes('movimiento') || lowerTitle.includes('circuito') || lowerTitle.includes('energia') || lowerTitle.includes('onda') || lowerTitle.includes('pendulo') || lowerTitle.includes('newton') || lowerTitle.includes('velocidad')) {
    return CONCEPTUAL_CAPSULES.fisica;
  }
  return CONCEPTUAL_CAPSULES.entorno_vivo;
}
