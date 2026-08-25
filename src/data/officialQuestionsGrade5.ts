// Banco Oficial ICFES Evaluar para Avanzar - Grado 5° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_5: Question[] = [
  {
    id: 501,
    grade: 5,
    questionNumber: 1,
    icfesCode: 'CN-5-01-EV',
    hasDiagram: true,
    diagramType: 'tree',
    title: 'Niveles de organización biológica en los seres vivos',
    contextText: `En los organismos pluricelulares, las células especializadas se agrupan de manera ordenada para cumplir funciones vitales complejas. Esta jerarquía biológica se organiza desde el nivel más simple hasta el organismo completo.`,
    statement: `Un grupo de estudiantes observa en el microscopio una muestra de tejido muscular del corazón. ¿Cuál es el orden correcto de menor a mayor complejidad en la organización de este sistema en el cuerpo humano?`,
    options: [
      { number: 1, letter: 'A', text: 'Órgano → Tejido → Célula → Sistema → Organismo' },
      { number: 2, letter: 'B', text: 'Célula → Tejido → Órgano → Sistema → Organismo' },
      { number: 3, letter: 'C', text: 'Sistema → Órgano → Tejido → Célula → Organismo' },
      { number: 4, letter: 'D', text: 'Célula → Órgano → Tejido → Organismo → Sistema' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Comprende que los seres vivos pluricelulares están constituidos por células especializadas que forman tejidos, órganos y sistemas.',
    evidence: 'Ordena de manera secuencial los niveles de organización biológica en animales y seres humanos.',
    standard: 'Identifico los niveles de organización celular de los seres vivos.',
    justification: 'La jerarquía biológica fundamental se organiza de forma ascendente: la célula es la unidad básica, las células semejantes forman tejidos, los tejidos estructuran órganos, los órganos coordinados forman sistemas y los sistemas constituyen al organismo.',
    invalidOptionsReasoning: {
      A: 'Presenta el orden inverso entre órgano y célula.',
      C: 'Comienza en el nivel de sistema en lugar de la unidad fundamental que es la célula.',
      D: 'Ubica erróneamente al órgano antes del tejido.'
    },
    socraticHints: {
      recordar: '¿Cuál es la unidad más pequeña y viva que compone a todos los seres vivos?',
      comprender: 'Cuando muchas células del mismo tipo trabajan juntas, ¿qué estructura forman antes de crear un órgano como el corazón?',
      aplicar: 'Revisa si el orden va de lo microscópico (célula) a lo macroscópico (organismo completo).',
      analizar: 'Compara la opción B con las demás: ¿cumple con la secuencia paso a paso sin saltarse el tejido?'
    }
  },
  {
    id: 502,
    grade: 5,
    questionNumber: 2,
    icfesCode: 'CN-5-02-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estados de la materia y el ciclo del agua',
    contextText: `Un recipiente con agua líquida se coloca sobre una estufa encendida. Después de varios minutos, el agua hierve y se observa vapor ascendiendo. Si sobre el vapor se coloca una tapa metálica fría, se forman pequeñas gotas de agua líquida en la superficie de la tapa.`,
    statement: `¿Cuáles son los dos cambios de estado que ocurrieron sucesivamente en el experimento?`,
    options: [
      { number: 1, letter: 'A', text: 'Fusión y solidificación' },
      { number: 2, letter: 'B', text: 'Evaporación y condensación' },
      { number: 3, letter: 'C', text: 'Condensación y sublimación' },
      { number: 4, letter: 'D', text: 'Solidificación y evaporación' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica los cambios de estado de la materia en términos de la ganancia o pérdida de energía térmica.',
    evidence: 'Identifica la evaporación y la condensación en situaciones cotidianas y en el ciclo del agua.',
    standard: 'Reconozco los cambios de estado del agua en la naturaleza.',
    justification: 'Al calentarse, el agua pasa de líquido a gas por evaporación (ebullición); luego, al chocar el vapor caliente con la tapa fría, pierde calor y pasa nuevamente a líquido por condensación.',
    invalidOptionsReasoning: {
      A: 'La fusión es el paso de sólido a líquido y la solidificación de líquido a sólido.',
      C: 'La sublimación ocurre de sólido a gas directamente sin pasar por líquido.',
      D: 'El agua no se congeló ni se convirtió en hielo en el experimento.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama el cambio cuando el agua líquida hierve y se convierte en vapor?',
      comprender: '¿Qué le pasa al vapor de agua cuando toca una superficie fría como la tapa?',
      aplicar: 'Relaciona este fenómeno con la formación de las nubes y la lluvia en la naturaleza.',
      analizar: 'Verifica qué opción contiene en primer lugar el paso a vapor y en segundo lugar la formación de gotas.'
    }
  },
  {
    id: 503,
    grade: 5,
    questionNumber: 3,
    icfesCode: 'CN-5-03-EF',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Separación de mezclas homogéneas y heterogéneas',
    contextText: `En el laboratorio de ciencias de la I.E. Simón Bolívar, los estudiantes tienen dos recipientes:
- Recipiente 1: Arena mezclada con agua.
- Recipiente 2: Sal completamente disuelta en agua.`,
    statement: `¿Qué métodos físicos adecuados deben emplear los estudiantes para separar los componentes de cada recipiente?`,
    options: [
      { number: 1, letter: 'A', text: 'Recipiente 1: Filtración; Recipiente 2: Evaporación' },
      { number: 2, letter: 'B', text: 'Recipiente 1: Imantación; Recipiente 2: Filtración' },
      { number: 3, letter: 'C', text: 'Recipiente 1: Evaporación; Recipiente 2: Decantación' },
      { number: 4, letter: 'D', text: 'Recipiente 1: Tamizado; Recipiente 2: Imantación' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Diferencia mezclas homogéneas y heterogéneas y selecciona las técnicas apropiadas para separar sus fases.',
    evidence: 'Aplica métodos como filtración y evaporación según el tamaño y la solubilidad de las sustancias.',
    standard: 'Clasifico y separo mezclas con base en las propiedades de sus componentes.',
    justification: 'La arena no se disuelve en agua (mezcla heterogénea sólido-líquido), por lo que se retiene en un papel de filtro por filtración. La sal está disuelta homogéneamente a nivel molecular, por lo que se requiere evaporar el agua para obtener la sal sólida.',
    invalidOptionsReasoning: {
      B: 'La imantación solo funciona con materiales ferromagnéticos como el hierro, no con arena ni sal.',
      C: 'La decantación no permite separar la sal disuelta en agua.',
      D: 'El tamizado separa sólidos de diferente tamaño, no sólidos insolubles en líquidos.'
    },
    socraticHints: {
      recordar: '¿Qué pasa si pasas agua con arena por un filtro de café o papel poroso?',
      comprender: 'Si la sal está disuelta de manera invisible en el agua, ¿el filtro la retendría o pasaría con el agua?',
      aplicar: 'Piensa en cómo se obtiene la sal marina en las salinas evaporando el agua con el sol.',
      analizar: 'Comprueba cuál opción combina la filtración para la arena y la evaporación para la sal.'
    }
  },
  {
    id: 504,
    grade: 5,
    questionNumber: 4,
    icfesCode: 'CN-5-04-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Circuitos eléctricos simples y conductores',
    contextText: `Un estudiante arma un circuito con una pila de 1.5 V, cables conductores de cobre, un interruptor y un bombillo. Al cerrar el interruptor, el bombillo se enciende inmediatamente. Luego, el estudiante reemplaza un tramo del cable de cobre por diferentes materiales para probar cuáles encienden el bombillo.`,
    statement: `¿Cuál de los siguientes materiales permitirá que el bombillo permanezca encendido al colocarse en el circuito?`,
    options: [
      { number: 1, letter: 'A', text: 'Un trozo de cuerda de lana seca' },
      { number: 2, letter: 'B', text: 'Un clip metálico de acero' },
      { number: 3, letter: 'C', text: 'Una regla de plástico' },
      { number: 4, letter: 'D', text: 'Un borrador de caucho' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Identifica materiales conductores y aislantes de la corriente eléctrica en circuitos cerrados.',
    evidence: 'Distingue metales conductores de materiales aislantes como plásticos, caucho y textiles.',
    standard: 'Construyo circuitos eléctricos simples e identifico materiales conductores y aislantes.',
    justification: 'Los metales como el acero poseen electrones libres que permiten el flujo continuo de corriente eléctrica a través del circuito cerrado. El plástico, el caucho y la lana son materiales aislantes que interrumpen el paso de la electricidad.',
    invalidOptionsReasoning: {
      A: 'La lana es un material textil aislante.',
      C: 'El plástico no conduce la electricidad.',
      D: 'El caucho es un aislante eléctrico ampliamente usado para recubrir cables.'
    },
    socraticHints: {
      recordar: '¿Qué tipo de materiales permiten que la electricidad viaje a través de ellos?',
      comprender: '¿De qué material están hechos los cables y los objetos metálicos conductores?',
      aplicar: 'Examina qué objeto de las opciones está fabricado en metal.',
      analizar: '¿Por qué el clip de acero cierra el circuito mientras el plástico lo bloquea?'
    }
  },
  {
    id: 505,
    grade: 5,
    questionNumber: 5,
    icfesCode: 'CN-5-05-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cadenas tróficas y flujo de energía en el ecosistema',
    contextText: `En un ecosistema del bosque andino tolimense se identifica la siguiente relación alimentaria:
Plantas verdes (pastos) → Saltamontes → Rana → Serpiente → Gavilán`,
    statement: `Si en este ecosistema se aplica un insecticida que elimina por completo a la población de saltamontes, ¿cuál será el efecto directo e inmediato en la red trófica?`,
    options: [
      { number: 1, letter: 'A', text: 'Aumentará la población de gavilanes' },
      { number: 2, letter: 'B', text: 'La población de ranas disminuirá por falta de alimento' },
      { number: 3, letter: 'C', text: 'Las plantas verdes se extinguirán de inmediato' },
      { number: 4, letter: 'D', text: 'Las serpientes comenzarán a realizar fotosíntesis' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Predice los efectos de la alteración de un nivel trófico en el equilibrio de una comunidad biológica.',
    evidence: 'Explica las consecuencias de la disminución o desaparición de presas o depredadores en una cadena alimentaria.',
    standard: 'Identifico cadenas y redes tróficas en ecosistemas terrestres y acuáticos.',
    justification: 'Las ranas son consumidores secundarios que se alimentan directamente de los saltamontes (herbívoros). Al desaparecer su fuente de alimento, su población sufrirá una disminución severa por inanición.',
    invalidOptionsReasoning: {
      A: 'Los gavilanes están en la cima de la cadena; la falta de alimento en niveles inferiores reduce sus presas, no las aumenta.',
      C: 'Al no haber saltamontes que consuman las plantas, la vegetación tenderá a crecer más inicialmente.',
      D: 'Las serpientes son animales carnívoros heterótrofos; no pueden realizar fotosíntesis.'
    },
    socraticHints: {
      recordar: '¿Quién se alimenta directamente del saltamontes en esta cadena trófica?',
      comprender: 'Si el animal que le sirve de comida desaparece, ¿qué le ocurre al depredador inmediato?',
      aplicar: 'Sigue las flechas de la cadena: Plantas → Saltamontes → Rana.',
      analizar: '¿Por qué la opción B es la consecuencia ecológica más directa y lógica?'
    }
  },
  {
    id: 506,
    grade: 5,
    questionNumber: 6,
    icfesCode: 'CN-5-06-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Adaptaciones morfológicas de los seres vivos',
    contextText: `Las plantas que habitan en zonas áridas y desérticas, como los cactus en el desierto de la Tatacoa, presentan tallos carnosos verdes y hojas transformadas en espinas delgadas y puntiagudas.`,
    statement: `¿Cuál es la principal ventaja adaptativa de que las hojas del cactus se hayan transformado en espinas?`,
    options: [
      { number: 1, letter: 'A', text: 'Atraer aves para alimentarse de néctar' },
      { number: 2, letter: 'B', text: 'Evitar la pérdida excesiva de agua por transpiración y defenderse de herbívoros' },
      { number: 3, letter: 'C', text: 'Absorber más luz solar que las hojas anchas' },
      { number: 4, letter: 'D', text: 'Aumentar la temperatura interna de la planta' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Relaciona las características morfológicas y fisiológicas de los seres vivos con las condiciones de su hábitat.',
    evidence: 'Reconoce las adaptaciones de plantas y animales frente al estrés hídrico y térmico.',
    standard: 'Explico las adaptaciones de los seres vivos al ambiente.',
    justification: 'En climas áridos con escasa precipitación, las hojas anchas perderían gran cantidad de agua por evaporación/transpiración. Al transformarse en espinas, reducen la superficie de contacto con el aire seco y defienden el agua almacenada en el tallo contra animales herbívoros.',
    invalidOptionsReasoning: {
      A: 'Las flores son las encargadas de atraer polinizadores, no las espinas defensivas.',
      C: 'Las hojas anchas captan más luz superficial, pero perderían demasiada agua.',
      D: 'El objetivo de la planta en el desierto es no sobrecalentarse ni deshidratarse.'
    },
    socraticHints: {
      recordar: '¿Cuál es el recurso más escaso y valioso en un desierto?',
      comprender: '¿Por dónde pierden agua las plantas cuando el clima es muy caluroso?',
      aplicar: 'Piensa en la forma de una espina comparada con una hoja de plátano grande.',
      analizar: '¿Qué dos beneficios simultáneos obtiene el cactus al tener espinas?'
    }
  },
  {
    id: 507,
    grade: 5,
    questionNumber: 7,
    icfesCode: 'CN-5-07-EF',
    hasDiagram: true,
    diagramType: 'bar_chart',
    title: 'Fuerza de fricción en diferentes superficies',
    contextText: `Un estudiante lanza un mismo carrito de juguete con la misma fuerza inicial sobre cuatro superficies diferentes y mide la distancia que recorre hasta detenerse:
- Superficie 1 (Baldosa lisa pulida): Recorre 4.5 metros.
- Superficie 2 (Mesa de madera lijada): Recorre 3.2 metros.
- Superficie 3 (Alfombra de lana): Recorre 1.1 metros.
- Superficie 4 (Pasto del patio): Recorre 0.6 metros.`,
    statement: `¿En cuál de las cuatro superficies la fuerza de fricción o rozamiento fue mayor sobre el carrito?`,
    options: [
      { number: 1, letter: 'A', text: 'En la baldosa lisa pulida' },
      { number: 2, letter: 'B', text: 'En la mesa de madera lijada' },
      { number: 3, letter: 'C', text: 'En el pasto del patio' },
      { number: 4, letter: 'D', text: 'En la alfombra de lana' }
    ],
    correctOption: 3,
    correctLetter: 'C',
    competency: 'Indagación',
    component: 'Entorno Físico',
    affirmation: 'Analiza datos experimentales sobre fuerzas de rozamiento y su relación con el tipo de superficie.',
    evidence: 'Relaciona una menor distancia recorrida con una mayor fuerza de fricción opuesta al movimiento.',
    standard: 'Identifico la influencia de fuerzas como la gravedad y el rozamiento en el movimiento de los objetos.',
    justification: 'La fuerza de fricción es la fuerza que se opone al deslizamiento entre dos superficies en contacto. A mayor rugosidad de la superficie (pasto), mayor es la fricción ejercida sobre las ruedas del carrito, frenándolo rápidamente en solo 0.6 metros.',
    invalidOptionsReasoning: {
      A: 'En la baldosa lisa la fricción fue mínima, por eso el carrito recorrió la mayor distancia (4.5 m).',
      B: 'La madera generó menor fricción que la alfombra y el pasto.',
      D: 'Aunque la alfombra tiene alta fricción, el pasto frenó al carrito en una distancia aún menor.'
    },
    socraticHints: {
      recordar: '¿Qué le hace la fricción al movimiento de un objeto?',
      comprender: 'Si una superficie frena el carro casi de inmediato (menos distancia), ¿la fricción fue grande o pequeña?',
      aplicar: 'Revisa los datos de la tabla: 4.5 m, 3.2 m, 1.1 m y 0.6 m.',
      analizar: '¿Cuál superficie produjo la menor distancia recorrida y por tanto la mayor oposición?'
    }
  },
  {
    id: 508,
    grade: 5,
    questionNumber: 8,
    icfesCode: 'CN-5-08-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Conducción térmica de los materiales',
    contextText: `Para revolver una sopa hirviendo a 95 °C, una cocinera puede elegir entre tres cucharas de la misma forma y tamaño: una de plata (metal), una de madera y una de plástico térmico.`,
    statement: `¿Por qué es más seguro usar la cuchara de madera para no quemarse la mano al cocinar?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque la madera es un buen conductor térmico que enfría la sopa' },
      { number: 2, letter: 'B', text: 'Porque la madera es un aislante térmico que transmite el calor muy lentamente' },
      { number: 3, letter: 'C', text: 'Porque la madera derrite el calor de la sopa' },
      { number: 4, letter: 'D', text: 'Porque el metal no absorbe calor' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Distingue entre materiales conductores y aislantes del calor en situaciones térmicas cotidianas.',
    evidence: 'Explica por qué los metales transmiten el calor rápidamente y la madera o el plástico actúan como aislantes.',
    standard: 'Identifico materiales conductores y aislantes del calor.',
    justification: 'Los metales son excelentes conductores térmicos, por lo que el mango de una cuchara metálica se calienta en segundos provocando quemaduras. La madera es un material aislante con baja conductividad térmica, lo que evita que el calor viaje con rapidez hacia la mano.',
    invalidOptionsReasoning: {
      A: 'La madera no es buen conductor térmico ni enfría los alimentos.',
      C: 'El calor es una forma de energía que se transfiere, no se "derrite".',
      D: 'El metal absorbe y transfiere el calor con gran rapidez.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa al mango de una cuchara de metal cuando la dejas dentro de una olla caliente?',
      comprender: '¿Por qué las ollas tienen mangos de madera o baquelita?',
      aplicar: 'Distingue entre un material que conduce el calor y uno que lo aísla.',
      analizar: '¿Qué propiedad física de la madera protege la mano del cocinero?'
    }
  },
  {
    id: 509,
    grade: 5,
    questionNumber: 9,
    icfesCode: 'CN-5-09-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Propagación de la luz y formación de sombras',
    contextText: `En una habitación oscura, un estudiante enciende una linterna y coloca sucesivamente tres láminas entre la linterna y una pared blanca:
- Lámina 1 (Vidrio transparente limpio): La luz pasa casi por completo y no se proyecta sombra oscura en la pared.
- Lámina 2 (Papel mantequilla encerado): Pasa una parte difusa de la luz.
- Lámina 3 (Cartulina negra gruesa): La luz no pasa y se forma una sombra nítida y oscura en la pared.`,
    statement: `¿Cómo se clasifican los materiales de las láminas 1, 2 y 3 según su interacción con la luz?`,
    options: [
      { number: 1, letter: 'A', text: '1: Opaco, 2: Translúcido, 3: Transparente' },
      { number: 2, letter: 'B', text: '1: Transparente, 2: Translúcido, 3: Opaco' },
      { number: 3, letter: 'C', text: '1: Translúcido, 2: Transparente, 3: Opaco' },
      { number: 4, letter: 'D', text: '1: Transparente, 2: Opaco, 3: Translúcido' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Clasifica los cuerpos en transparentes, translúcidos y opacos de acuerdo con el paso de la luz a través de ellos.',
    evidence: 'Relaciona la formación de sombras con el bloqueo de la luz por materiales opacos.',
    standard: 'Reconozco que la luz viaja en línea recta y se propaga en diferentes medios.',
    justification: 'Los cuerpos transparentes dejan pasar casi toda la luz permitiendo ver con claridad; los translúcidos dejan pasar solo una parte difusa; los opacos bloquean la luz por completo originando sombras.',
    invalidOptionsReasoning: {
      A: 'Invierte el orden entre opaco y transparente.',
      C: 'El vidrio limpio es transparente, no translúcido.',
      D: 'La cartulina es opaca, no translúcida.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama un material a través del cual puedes ver claramente, como una ventana limpia?',
      comprender: '¿Cómo se llama el material que no deja pasar nada de luz y forma sombra oscura?',
      aplicar: 'Ubica la lámina 1 (vidrio), lámina 2 (papel mantequilla) y lámina 3 (cartulina).',
      analizar: '¿Qué opción tiene la secuencia exacta: Transparente → Translúcido → Opaco?'
    }
  },
  {
    id: 510,
    grade: 5,
    questionNumber: 10,
    icfesCode: 'CN-5-10-EV',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Factores que influyen en la germinación de semillas',
    contextText: `Un grupo de estudiantes investiga las condiciones que necesita una semilla de fríjol para germinar. Preparan 4 vasos plásticos con algodón y 5 semillas cada uno bajo diferentes condiciones durante 6 días:
- Vaso A: Agua + Luz solar + Temperatura ambiente (24 °C) → Germinaron 5 semillas.
- Vaso B: Agua + En oscuridad total dentro de una caja + 24 °C → Germinaron 5 semillas.
- Vaso C: Sin agua (seco) + Luz solar + 24 °C → Germinaron 0 semillas.
- Vaso D: Agua + Congelador (-4 °C) → Germinaron 0 semillas.`,
    statement: `A partir de los resultados obtenidos en el experimento, ¿cuál es el factor indispensable para que ocurra la germinación inicial de estas semillas?`,
    options: [
      { number: 1, letter: 'A', text: 'La luz solar directa permanente' },
      { number: 2, letter: 'B', text: 'La presencia de agua líquida y una temperatura adecuada' },
      { number: 3, letter: 'C', text: 'Temperaturas bajo cero constantes' },
      { number: 4, letter: 'D', text: 'La ausencia total de oxígeno' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Formula conclusiones científicas válidas basadas en tablas de resultados experimentales.',
    evidence: 'Determina qué variables son indispensables para la germinación comparando tratamientos con y sin agua.',
    standard: 'Diseño y realizo experimentos sencillos para poner a prueba hipótesis biológicas.',
    justification: 'Al comparar el Vaso A con el Vaso B se observa que las semillas germinan tanto con luz como en oscuridad. Sin embargo, en el Vaso C (sin agua) y en el Vaso D (congeladas), ninguna semilla germinó, demostrando que el agua líquida y la temperatura cálida son indispensables.',
    invalidOptionsReasoning: {
      A: 'En el Vaso B las semillas germinaron en completa oscuridad, demostrando que la luz no es el factor limitante inicial.',
      C: 'En el congelador a -4 °C germinaron 0 semillas.',
      D: 'Las semillas requieren oxígeno para la respiración celular durante la germinación.'
    },
    socraticHints: {
      recordar: '¿Qué pasó con las semillas en el Vaso B que estaba a oscuras?',
      comprender: '¿Qué tenían en común los vasos donde NO germinó ninguna semilla (C y D)?',
      aplicar: 'Compara las variables de agua y temperatura entre los vasos con éxito y los que fallaron.',
      analizar: '¿Qué conclusión está respaldada 100% por los datos de la tabla?'
    }
  },
  {
    id: 511,
    grade: 5,
    questionNumber: 11,
    icfesCode: 'CN-5-11-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Sistema digestivo humano y absorción de nutrientes',
    contextText: `Durante la digestión de los alimentos, estos recorren el tubo digestivo sufriendo transformaciones mecánicas y químicas. En uno de los órganos del sistema digestivo, las sustancias nutritivas simples (como la glucosa, aminoácidos y ácidos grasos) atraviesan la pared interna cubierta de vellosidades hacia los vasos sanguíneos para ser transportadas a todas las células del cuerpo.`,
    statement: `¿En qué órgano del sistema digestivo ocurre principalmente la absorción de los nutrientes hacia la sangre?`,
    options: [
      { number: 1, letter: 'A', text: 'En el esófago' },
      { number: 2, letter: 'B', text: 'En el intestino delgado' },
      { number: 3, letter: 'C', text: 'En el estómago' },
      { number: 4, letter: 'D', text: 'En la boca' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Describe la función de los órganos del sistema digestivo en el procesamiento y absorción de nutrientes.',
    evidence: 'Identifica al intestino delgado como el órgano principal de absorción gracias a sus vellosidades intestinales.',
    standard: 'Relaciono los sistemas del cuerpo humano (digestivo, respiratorio, circulatorio) con la función de nutrición.',
    justification: 'El intestino delgado posee millones de microvellosidades que aumentan la superficie de absorción, permitiendo que los nutrientes digeridos pasen eficientemente a los capilares sanguíneos.',
    invalidOptionsReasoning: {
      A: 'El esófago solo transporta el bolo alimenticio desde la faringe hasta el estómago.',
      C: 'El estómago realiza digestión química y mecánica de proteínas con ácido clorhídrico, pero no es el sitio principal de absorción de nutrientes.',
      D: 'En la boca ocurre la masticación y la digestión inicial del almidón.'
    },
    socraticHints: {
      recordar: '¿Qué órgano mide varios metros y tiene paredes con vellosidades llenas de vasos sanguíneos?',
      comprender: '¿Cuál es la diferencia entre descomponer la comida (digerir) y pasarla a la sangre (absorber)?',
      aplicar: 'Piensa en qué parte del tubo digestivo termina la digestión química y entran los nutrientes a la sangre.',
      analizar: '¿Por qué el intestino delgado está especialmente diseñado para la absorción?'
    }
  },
  {
    id: 512,
    grade: 5,
    questionNumber: 12,
    icfesCode: 'CN-5-12-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Composición del suelo y capacidad de retención de agua',
    contextText: `Un agricultor de la vereda El Totumo (Ibagué) desea cultivar hortalizas. Analiza tres tipos de suelo:
- Suelo arenoso: Partículas grandes con amplios poros; el agua se escurre de inmediato.
- Suelo arcilloso: Partículas diminutas muy compactas; el agua se encharca y forma lodo espeso que asfixia las raíces.
- Suelo franco con abundante materia orgánica (humus): Mezcla equilibrada de arena, limo, arcilla y restos biológicos descompuestos; retiene humedad sin encharcarse y es rico en nutrientes.`,
    statement: `¿Cuál de los suelos es el más adecuado para el cultivo saludable de las hortalizas y por qué?`,
    options: [
      { number: 1, letter: 'A', text: 'El suelo arenoso, porque deja secas las raíces rápidamente' },
      { number: 2, letter: 'B', text: 'El suelo franco con humus, porque aporta nutrientes y retiene la humedad adecuada con buena aireación' },
      { number: 3, letter: 'C', text: 'El suelo arcilloso, porque encharca toda el agua impidiendo el paso de aire' },
      { number: 4, letter: 'D', text: 'Cualquier suelo que no tenga materia orgánica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Reconoce la importancia del suelo y su fertilidad en la producción agrícola sostenible.',
    evidence: 'Relaciona la textura y la materia orgánica del suelo con su capacidad para sustentar cultivos.',
    standard: 'Analizo la importancia del suelo como recurso natural y las prácticas para su conservación.',
    justification: 'El suelo franco con humus proporciona el equilibrio ideal de textura: retiene el agua suficiente para la planta sin inundar los poros de aire, al tiempo que libera minerales y nutrientes esenciales procedentes de la materia orgánica descompuesta.',
    invalidOptionsReasoning: {
      A: 'El suelo arenoso pierde el agua y los nutrientes por lixiviación rápidamente, marchitando las plantas.',
      C: 'El encharcamiento del suelo arcilloso pudre las raíces por falta de oxígeno.',
      D: 'La materia orgánica es indispensable para la fertilidad del suelo agrícola.'
    },
    socraticHints: {
      recordar: '¿Qué dos cosas necesitan las raíces de una planta: solo agua o también aire y nutrientes?',
      comprender: '¿Qué le pasa a una planta si el suelo se seca en minutos o si se encharca como barro impenetrable?',
      aplicar: 'Evalúa las propiedades del humus en la agricultura tolimense.',
      analizar: '¿Qué opción combina fertilidad, humedad balanceada y aireación?'
    }
  },
  {
    id: 513,
    grade: 5,
    questionNumber: 13,
    icfesCode: 'CN-5-13-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Propagación del sonido a través de diferentes medios',
    contextText: `Dos niños realizan un experimento con un "teléfono de vasos": unen el fondo de dos vasos de plástico con un hilo de lana largo bien templado. Cuando uno susurra suavemente dentro de su vaso, el otro niño escucha con total claridad colocando su oreja en el otro vaso a 10 metros de distancia. Si el hilo se afloja y queda colgando sin tensión, el sonido deja de transmitirse.`,
    statement: `¿Qué principio físico explica por qué el sonido viaja a través del hilo templado?`,
    options: [
      { number: 1, letter: 'A', text: 'La voz viaja en forma de electricidad por el hilo' },
      { number: 2, letter: 'B', text: 'La voz hace vibrar el fondo del vaso y esas vibraciones mecánicas viajan a través del hilo tenso como ondas sonoras' },
      { number: 3, letter: 'C', text: 'El hilo absorbe el aire y lo sopla al otro vaso' },
      { number: 4, letter: 'D', text: 'El sonido solo se puede propagar en el vacío espacial' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Reconoce que el sonido es una onda mecánica que se propaga a través de la vibración de la materia.',
    evidence: 'Explica cómo las vibraciones se transmiten en medios sólidos como hilos tensos o metales.',
    standard: 'Identifico que el sonido se produce por vibraciones y requiere un medio material para propagarse.',
    justification: 'El sonido es una perturbación u onda mecánica producida por vibraciones. Al hablar, las cuerdas vocales hacen vibrar el aire y el fondo del vaso; al estar el hilo tenso, las moléculas del sólido transmiten la vibración longitudinalmente hasta el otro vaso.',
    invalidOptionsReasoning: {
      A: 'El hilo de lana no conduce corriente eléctrica en este experimento; es transmisión acústica mecánica.',
      C: 'El hilo no transporta masas de aire.',
      D: 'El sonido NO se propaga en el vacío porque requiere un medio material con partículas para vibrar.'
    },
    socraticHints: {
      recordar: '¿Cómo se genera cualquier sonido (por ejemplo, al tocar una cuerda de guitarra)?',
      comprender: '¿Por qué el hilo debe estar bien templado para que las partículas puedan transmitir la vibración?',
      aplicar: 'Compara si este teléfono funciona con electricidad o con vibración mecánica pura.',
      analizar: '¿Qué opción define con precisión el concepto de vibraciones mecánicas transmitidas por un medio sólido?'
    }
  },
  {
    id: 514,
    grade: 5,
    questionNumber: 14,
    icfesCode: 'CN-5-14-CTS',
    hasDiagram: true,
    diagramType: 'bar_chart',
    title: 'Fuentes de energía renovables vs no renovables',
    contextText: `En una comunidad rural del Tolima se debate cómo generar electricidad. Una propuesta sugiere instalar paneles solares fotovoltaicos en los techos y pequeños aerogeneradores (viento), mientras que otra propone construir una planta que queme carbón y diésel.`,
    statement: `¿Cuál es la principal ventaja ambiental de elegir la energía solar y eólica frente a la quema de carbón?`,
    options: [
      { number: 1, letter: 'A', text: 'Producen grandes cantidades de humo tóxico y cenizas' },
      { number: 2, letter: 'B', text: 'Son fuentes inagotables que no emiten gases contaminantes ni de efecto invernadero durante su operación' },
      { number: 3, letter: 'C', text: 'Se agotan rápidamente en menos de un año' },
      { number: 4, letter: 'D', text: 'Aumentan el calentamiento global de la atmósfera' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Compara fuentes de energía renovables y no renovables evaluando su impacto ambiental.',
    evidence: 'Identifica las ventajas de las energías limpias (solar, eólica, hidroeléctrica) frente a los combustibles fósiles.',
    standard: 'Evalúo el impacto del uso de diferentes fuentes de energía en el medio ambiente.',
    justification: 'La energía solar y la eólica son renovables y limpias: aprovechan recursos naturales inagotables (la radiación solar y el viento) sin generar emisiones de dióxido de carbono ($CO_2$) ni hollín durante la generación eléctrica.',
    invalidOptionsReasoning: {
      A: 'El humo y las cenizas provienen de la quema de carbón y diésel, no de paneles solares.',
      C: 'La radiación solar y el viento no se agotan en un año.',
      D: 'Las energías renovables mitigan el calentamiento global en lugar de aumentarlo.'
    },
    socraticHints: {
      recordar: '¿Qué significa que una energía sea "renovable"?',
      comprender: '¿Qué sale por la chimenea cuando se quema carbón o gasolina comparado con un panel solar?',
      aplicar: 'Evalúa la huella de carbono de ambas alternativas energéticas.',
      analizar: '¿Qué opción describe la ausencia de emisiones y la naturaleza inagotable del sol y el viento?'
    }
  },
  {
    id: 515,
    grade: 5,
    questionNumber: 15,
    icfesCode: 'CN-5-15-EV',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Clasificación de animales: Vertebrados e Invertebrados',
    contextText: `Un biólogo clasifica cuatro animales encontrados en la cuenca del río Coello:
- Animal W (Trucha): Posee columna vertebral ósea interna y aletas.
- Animal X (Caracol de río): Tiene concha calcárea externa pero carece de huesos y columna vertebral.
- Animal Y (Rana andina): Posee esqueleto interno con columna vertebral y extremidades.
- Animal Z (Libélula): Posee exoesqueleto de quitina y cuerpo segmentado sin huesos internos.`,
    statement: `¿Cuáles de estos animales pertenecen al grupo de los vertebrados?`,
    options: [
      { number: 1, letter: 'A', text: 'Solo X y Z' },
      { number: 2, letter: 'B', text: 'Solo W y Y' },
      { number: 3, letter: 'C', text: 'Solo W y X' },
      { number: 4, letter: 'D', text: 'Solo Y y Z' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Clasifica a los animales en vertebrados e invertebrados según la presencia de esqueleto interno y columna vertebral.',
    evidence: 'Distingue peces y anfibios (vertebrados) de moluscos e insectos (invertebrados).',
    standard: 'Clasifico seres vivos en diversos grupos taxonómicos de acuerdo con sus características morfológicas.',
    justification: 'Los vertebrados son animales que poseen un endoesqueleto óseo o cartilaginoso con columna vertebral articulada (como la trucha W y la rana Y). El caracol X (molusco) y la libélula Z (artrópodo) son invertebrados.',
    invalidOptionsReasoning: {
      A: 'X y Z son invertebrados.',
      C: 'El caracol X no es vertebrado.',
      D: 'La libélula Z es un invertebrado.'
    },
    socraticHints: {
      recordar: '¿Cuál es el rasgo anatómico principal que define a un animal vertebrado?',
      comprender: '¿Tienen huesos y columna vertebral los insectos y los caracoles?',
      aplicar: 'Identifica qué animales de la lista tienen columna vertebral: trucha (pez) y rana (anfibio).',
      analizar: '¿Qué opción agrupa exclusivamente a W y Y?'
    }
  },
  {
    id: 516,
    grade: 5,
    questionNumber: 16,
    icfesCode: 'CN-5-16-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Contaminación hídrica y conservación en la cuenca del Combeima',
    contextText: `El río Combeima abastece el acueducto de la ciudad de Ibagué. Sin embargo, en algunas zonas turísticas se arrojan botellas plásticas, empaques de alimentos y aguas con detergentes directamente al río, lo que deteriora la calidad del agua y amenaza a las especies acuáticas.`,
    statement: `¿Cuál de las siguientes acciones ciudadanas e institucionales es la más eficaz y sostenible para proteger la cuenca del río Combeima?`,
    options: [
      { number: 1, letter: 'A', text: 'Canalizar todo el río con paredes de cemento y cubrirlo con asfalto' },
      { number: 2, letter: 'B', text: 'Implementar plantas de tratamiento de aguas residuales, reforestar las riberas y fomentar la disposición adecuada de residuos' },
      { number: 3, letter: 'C', text: 'Prohibir que los ciudadanos beban agua' },
      { number: 4, letter: 'D', text: 'Arrojar más detergentes para desinfectar el agua del río' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Propone soluciones ambientales viables y sostenibles para la conservación y recuperación de fuentes hídricas locales.',
    evidence: 'Reconoce la reforestación, el tratamiento de aguas y la cultura ambiental como pilares del cuidado del agua.',
    standard: 'Identifico el impacto de las actividades humanas en los recursos hídricos y propongo medidas de protección.',
    justification: 'La combinación de tecnologías de saneamiento básico (plantas de tratamiento), restauración ecológica de cuencas (reforestación con especies nativas) y educación ambiental comunitaria es la estrategia integral comprobada para preservar el río.',
    invalidOptionsReasoning: {
      A: 'Canalizar y sellar el río destruye el ecosistema ribereño y agrava las inundaciones torrenciales.',
      C: 'El agua potable es un derecho vital indispensable.',
      D: 'Los detergentes contienen fosfatos y surfactantes que causan eutrofización y muerte de peces.'
    },
    socraticHints: {
      recordar: '¿Qué necesita un río para mantenerse limpio: árboles en sus orillas o basura y cemento?',
      comprender: '¿Cómo se limpian las aguas usadas antes de devolverlas a la naturaleza?',
      aplicar: 'Evalúa el impacto positivo de sembrar árboles y no tirar plásticos en las cuencas de Ibagué.',
      analizar: '¿Qué opción plantea una solución científica, ecológica y ciudadana completa?'
    }
  },
  {
    id: 517,
    grade: 5,
    questionNumber: 17,
    icfesCode: 'CN-5-17-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Magnetismo: Polos magnéticos y fuerzas de atracción y repulsión',
    contextText: `Un estudiante tiene dos imanes de barra con sus polos Norte (N) y Sur (S) claramente identificados. Realiza dos ensayos acercando los imanes:
- Ensayo 1: Acerca el polo Norte del imán 1 al polo Norte del imán 2.
- Ensayo 2: Acerca el polo Norte del imán 1 al polo Sur del imán 2.`,
    statement: `¿Qué fuerzas experimentarán los imanes en cada uno de los ensayos?`,
    options: [
      { number: 1, letter: 'A', text: 'Ensayo 1: Fuerza de atracción; Ensayo 2: Fuerza de repulsión' },
      { number: 2, letter: 'B', text: 'Ensayo 1: Fuerza de repulsión; Ensayo 2: Fuerza de atracción' },
      { number: 3, letter: 'C', text: 'En ambos ensayos se atraen con la misma fuerza' },
      { number: 4, letter: 'D', text: 'En ningún ensayo ocurre fuerza alguna' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Describe el comportamiento de los imanes y las interacciones entre polos magnéticos iguales y opuestos.',
    evidence: 'Aplica la ley magnética: polos iguales se repelen y polos opuestos se atraen.',
    standard: 'Reconozco las fuerzas magnéticas y sus efectos en diferentes materiales.',
    justification: 'La ley fundamental del magnetismo establece que los polos magnéticos del mismo nombre (Norte-Norte o Sur-Sur) se repelen mutuamente empujándose hacia afuera, mientras que los polos de distinto nombre (Norte-Sur) se atraen.',
    invalidOptionsReasoning: {
      A: 'Invierte las leyes del magnetismo.',
      C: 'Polos iguales nunca se atraen.',
      D: 'Los campos magnéticos interactúan generando fuerzas a distancia medibles.'
    },
    socraticHints: {
      recordar: '¿Qué ocurre cuando intentas juntar dos polos iguales de dos imanes (Norte con Norte)?',
      comprender: '¿Cuál es la regla básica de los imanes para polos iguales y polos diferentes?',
      aplicar: 'Aplica la regla al Ensayo 1 (N con N) y Ensayo 2 (N con S).',
      analizar: '¿Qué opción señala repulsión en el primero y atracción en el segundo?'
    }
  },
  {
    id: 518,
    grade: 5,
    questionNumber: 18,
    icfesCode: 'CN-5-18-EV',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Tipos de respiración en los animales',
    contextText: `Los animales han desarrollado diversas estructuras especializadas para el intercambio de gases ($O_2$ y $CO_2$) según el medio en el que viven:
- Lombriz de tierra: Intercambia gases a través de su piel húmeda y delgada.
- Trucha arcoíris: Absorbe el oxígeno disuelto en el agua mediante branquias laminares vascularizadas.
- Perro criollo: Realiza el intercambio gaseoso mediante pulmones.
- Grillo o saltamontes: Respira mediante una red interna de tubos llamados tráqueas con espiráculos externos.`,
    statement: `¿Cómo se denomina respectivamente el tipo de respiración de la lombriz, la trucha y el grillo?`,
    options: [
      { number: 1, letter: 'A', text: 'Lombriz: Pulmonar; Trucha: Traqueal; Grillo: Cutánea' },
      { number: 2, letter: 'B', text: 'Lombriz: Cutánea; Trucha: Branquial; Grillo: Traqueal' },
      { number: 3, letter: 'C', text: 'Lombriz: Branquial; Trucha: Cutánea; Grillo: Pulmonar' },
      { number: 4, letter: 'D', text: 'Lombriz: Traqueal; Trucha: Pulmonar; Grillo: Branquial' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Identifica los diferentes tipos de respiración en animales (cutánea, branquial, pulmonar y traqueal).',
    evidence: 'Asocia el órgano respiratorio con el nombre del tipo de respiración correspondiente.',
    standard: 'Relaciono las estructuras de los seres vivos con las funciones vitales que realizan.',
    justification: 'La respiración por la piel se llama cutánea (lombriz), por branquias se llama branquial (peces como la trucha), y por tubos traqueales se llama traqueal (insectos como el grillo).',
    invalidOptionsReasoning: {
      A: 'La lombriz no tiene pulmones ni la trucha tráqueas.',
      C: 'La lombriz no tiene branquias ni la trucha respira por la piel.',
      D: 'La trucha no tiene pulmones.'
    },
    socraticHints: {
      recordar: '¿Qué palabra se relaciona con la piel (cutis), con las branquias y con las tráqueas?',
      comprender: '¿Cómo respira un pez en el agua y cómo respira una lombriz en la tierra húmeda?',
      aplicar: 'Empareja: Piel = Cutánea, Branquias = Branquial, Tráqueas = Traqueal.',
      analizar: '¿Qué opción presenta los tres términos en el orden solicitado?'
    }
  },
  {
    id: 519,
    grade: 5,
    questionNumber: 19,
    icfesCode: 'CN-5-19-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Medición de propiedades de la materia: Masa y Volumen',
    contextText: `Para determinar el volumen de una piedra irregular, un estudiante vierte agua en una probeta graduada hasta la marca de 50 mL. Luego, introduce la piedra completamente dentro del agua y observa que el nivel del agua sube hasta la marca de 75 mL.`,
    statement: `¿Cuál es el volumen de la piedra sumergida?`,
    options: [
      { number: 1, letter: 'A', text: '125 mL' },
      { number: 2, letter: 'B', text: '25 mL ($cm^3$)' },
      { number: 3, letter: 'C', text: '50 mL' },
      { number: 4, letter: 'D', text: '75 mL' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Físico',
    affirmation: 'Calcula el volumen de cuerpos irregulares utilizando el método de desplazamiento de líquidos en instrumentos graduados.',
    evidence: 'Aplica la fórmula $V_{cuerpo} = V_{final} - V_{inicial}$ para hallar el volumen desplazado.',
    standard: 'Utilizo instrumentos de medición apropiados para cuantificar propiedades de la materia como masa y volumen.',
    justification: 'El volumen de un sólido irregular se obtiene restando el volumen inicial del líquido del volumen final tras sumergir el objeto: $V_{piedra} = 75\\text{ mL} - 50\\text{ mL} = 25\\text{ mL}$ (equivalente a $25\\text{ cm}^3$).',
    invalidOptionsReasoning: {
      A: '125 mL es la suma de ambos volúmenes, lo cual es matemáticamente incorrecto.',
      C: '50 mL es solo el volumen inicial del agua sin la piedra.',
      D: '75 mL es el volumen total de agua más piedra, no el volumen propio del sólido.'
    },
    socraticHints: {
      recordar: '¿Cuánto marcaba el agua antes de meter la piedra?',
      comprender: '¿Cuánto subió el nivel del agua únicamente debido al espacio que ocupa la piedra?',
      aplicar: 'Resta: 75 mL menos 50 mL.',
      analizar: '¿Cuál es el resultado exacto de la resta de volúmenes?'
    }
  },
  {
    id: 520,
    grade: 5,
    questionNumber: 20,
    icfesCode: 'CN-5-20-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ciclo biológico de los insectos: Metamorfosis completa',
    contextText: `En el huerto escolar de la I.E. Simón Bolívar, los estudiantes observan el ciclo de vida de la mariposa monarca:
1. La hembra deposita pequeños huevos sobre las hojas de algodoncillo.
2. Del huevo nace una oruga voraz (larva) que se alimenta de hojas.
3. La oruga se fija a una rama y forma una crisálida protectora (pupa).
4. Dentro de la crisálida ocurre una transformación total y emerge una mariposa adulta con alas coloridas capaz de reproducirse.`,
    statement: `¿Cómo se clasifica este tipo de desarrollo biológico en los insectos?`,
    options: [
      { number: 1, letter: 'A', text: 'Reproducción asexual por gemación' },
      { number: 2, letter: 'B', text: 'Metamorfosis completa (holometábola)' },
      { number: 3, letter: 'C', text: 'Metamorfosis incompleta sin fase de pupa' },
      { number: 4, letter: 'D', text: 'Clonación biológica vegetal' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Describe los ciclos de vida de diferentes animales reconociendo los cambios anatómicos durante la metamorfosis.',
    evidence: 'Distingue la metamorfosis completa (huevo-larva-pupa-adulto) de otros tipos de desarrollo.',
    standard: 'Describo y comparo ciclos de vida en diversos seres vivos.',
    justification: 'La metamorfosis completa (holometábola) se caracteriza por pasar por cuatro fases morfológicamente muy distintas: huevo, larva (oruga), pupa (crisálida) y adulto (imago).',
    invalidOptionsReasoning: {
      A: 'La gemación es un tipo de reproducción asexual en levaduras o hidras, no en mariposas.',
      C: 'La metamorfosis incompleta pasa de huevo a ninfa y adulto sin formar pupa ni crisálida.',
      D: 'Las mariposas son animales del reino animalia, no plantas.'
    },
    socraticHints: {
      recordar: '¿Cuáles son las 4 etapas por las que pasa la mariposa?',
      comprender: '¿Cómo se llama el proceso biológico de cambio total que incluye la fase de oruga y crisálida?',
      aplicar: 'Distingue entre metamorfosis completa (con pupa) e incompleta (sin pupa).',
      analizar: '¿Qué opción nombra correctamente la metamorfosis completa holometábola?'
    }
  }
];
