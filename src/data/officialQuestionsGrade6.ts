// Banco Oficial ICFES Evaluar para Avanzar - Grado 6° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_6: Question[] = [
  {
    id: 601,
    grade: 6,
    questionNumber: 1,
    icfesCode: 'CN-6-01-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estructura celular: Diferencias entre células procariotas y eucariotas',
    contextText: `Al analizar en el laboratorio dos muestras biológicas al microscopio óptico y electrónico, se identifican las siguientes características:
- Muestra 1: Presenta una membrana plasmática, ribosomas y una molécula de ADN circular libre y dispersa en el citoplasma, sin membrana nuclear ni organelos membranosos.
- Muestra 2: Presenta un núcleo bien definido rodeado por una envoltura nuclear que protege el material genético, además de mitocondrias, retículo endoplasmático y aparato de Golgi.`,
    statement: `¿Cómo se clasifican respectivamente las células de la Muestra 1 y de la Muestra 2?`,
    options: [
      { number: 1, letter: 'A', text: 'Muestra 1: Célula eucariota; Muestra 2: Célula procariota' },
      { number: 2, letter: 'B', text: 'Muestra 1: Célula procariota (como una bacteria); Muestra 2: Célula eucariota (como una célula animal o vegetal)' },
      { number: 3, letter: 'C', text: 'Ambas muestras son virus acelulares' },
      { number: 4, letter: 'D', text: 'Ambas muestras son células procariotas vegetales' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Compara y clasifica los tipos celulares (procariotas y eucariotas) con base en la presencia o ausencia de núcleo y organelos membranosos.',
    evidence: 'Distingue bacterias (procariotas) de células complejas (eucariotas).',
    standard: 'Explico la estructura de la célula y las funciones básicas de sus componentes.',
    justification: 'Las células procariotas (pro = antes, karyon = núcleo) carecen de núcleo delimitado por membrana y de organelos membranosos; su ADN está libre en el nucleoide. Las células eucariotas (eu = verdadero) poseen un núcleo verdadero rodeado por carioteca y múltiples organelos especializados.',
    invalidOptionsReasoning: {
      A: 'Invierte la clasificación celular fundamental.',
      C: 'Los virus no son células completas ni poseen citoplasma con ribosomas propios.',
      D: 'No existen células procariotas vegetales; las plantas son eucariotas pluricelulares.'
    },
    socraticHints: {
      recordar: '¿Qué significa el término "procariota" y "eucariota"?',
      comprender: '¿Cuál de los dos tipos celulares tiene el ADN encerrado en un núcleo con membrana?',
      aplicar: 'Empareja Muestra 1 (sin núcleo) con procariota y Muestra 2 (con núcleo) con eucariota.',
      analizar: '¿Qué opción describe con exactitud científica estas dos muestras?'
    }
  },
  {
    id: 602,
    grade: 6,
    questionNumber: 2,
    icfesCode: 'CN-6-02-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Comparación entre célula vegetal y célula animal',
    contextText: `Un estudiante observa una célula vegetal bajo el microscopio y nota tres estructuras que le permiten a la planta mantenerse erguida, realizar fotosíntesis y almacenar grandes volúmenes de agua y solutos:
1. Una pared celular rígida de celulosa exterior a la membrana.
2. Cloroplastos con clorofila verde.
3. Una gran vacuola central.`,
    statement: `¿Cuál de las siguientes funciones NO podría realizar una célula vegetal si careciera por completo de cloroplastos?`,
    options: [
      { number: 1, letter: 'A', text: 'La respiración celular mitocondrial' },
      { number: 2, letter: 'B', text: 'La síntesis de glucosa a partir de luz solar, agua y $CO_2$ (fotosíntesis)' },
      { number: 3, letter: 'C', text: 'La división celular' },
      { number: 4, letter: 'D', text: 'El transporte pasivo de agua por ósmosis' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Relaciona la función de organelos celulares vegetales con los procesos metabólicos de nutrición autótrofa.',
    evidence: 'Identifica al cloroplasto como la sede exclusiva de la fotosíntesis en células vegetales.',
    standard: 'Identifico la función de los organelos celulares en el metabolismo.',
    justification: 'Los cloroplastos son los organelos que contienen los tilacoides con clorofila, donde se absorben los fotones lumínicos para transformar el agua y el dióxido de carbono en glucosa y oxígeno.',
    invalidOptionsReasoning: {
      A: 'La respiración celular se lleva a cabo en las mitocondrias, no en los cloroplastos.',
      C: 'La división celular está coordinada por el núcleo y el citoesqueleto.',
      D: 'La ósmosis ocurre a través de la membrana plasmática y acuaporinas.'
    },
    socraticHints: {
      recordar: '¿Cuál es la función principal de los cloroplastos que le da el color verde a las hojas?',
      comprender: '¿Qué proceso vital transforma la energía del sol en alimento químico (azúcar)?',
      aplicar: 'Descarta las funciones que corresponden a la mitocondria o a la membrana.',
      analizar: '¿Por qué la ausencia de cloroplastos cancela de inmediato la fotosíntesis?'
    }
  },
  {
    id: 603,
    grade: 6,
    questionNumber: 3,
    icfesCode: 'CN-6-03-EF',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Sustancias puras: Elementos químicos y Compuestos químicos',
    contextText: `En el laboratorio se analizan cuatro sustancias puras:
- Sustancia A (Hierro metálico - $Fe$): Formada únicamente por átomos con 26 protones; no puede descomponerse en sustancias más simples por métodos químicos.
- Sustancia B (Agua pura - $H_2O$): Formada por átomos de hidrógeno y oxígeno en proporción fija 2:1; se puede descomponer mediante electrólisis en gases $H_2$ y $O_2$.
- Sustancia C (Gas Oxígeno - $O_2$): Molécula formada por un solo tipo de elemento.
- Sustancia D (Cloruro de sodio - $NaCl$): Formada por iones de sodio y cloro en enlace iónico.`,
    statement: `¿Cuáles de las sustancias analizadas corresponden a compuestos químicos?`,
    options: [
      { number: 1, letter: 'A', text: 'Solo A y C' },
      { number: 2, letter: 'B', text: 'Solo B y D' },
      { number: 3, letter: 'C', text: 'Solo A y B' },
      { number: 4, letter: 'D', text: 'Solo C y D' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Distingue elementos químicos de compuestos químicos según su composición atómica y posibilidad de descomposición.',
    evidence: 'Clasifica sustancias puras en elementos (un solo tipo de átomo) y compuestos (dos o más elementos combinados químicamente).',
    standard: 'Clasifico sustancias en elementos, compuestos y mezclas.',
    justification: 'Un compuesto químico es una sustancia pura formada por la unión química de dos o más elementos diferentes en proporciones de masa definidas (como el agua $H_2O$ y la sal $NaCl$). El hierro ($Fe$) y el oxígeno ($O_2$) son elementos químicos.',
    invalidOptionsReasoning: {
      A: 'El hierro y el oxígeno gaseoso son elementos químicos, no compuestos.',
      C: 'El hierro es un elemento puro.',
      D: 'El gas oxígeno $O_2$ es un elemento diatómico formado por átomos de la misma especie.'
    },
    socraticHints: {
      recordar: '¿Qué es un compuesto químico y en qué se diferencia de un elemento de la tabla periódica?',
      comprender: '¿Cuántos elementos químicos diferentes hay en la fórmula del agua ($H_2O$) y en la sal ($NaCl$)?',
      aplicar: 'Separa las fórmulas que tienen dos o más símbolos químicos distintos de las que tienen solo uno.',
      analizar: '¿Qué opción agrupa correctamente a las dos sustancias compuestas?'
    }
  },
  {
    id: 604,
    grade: 6,
    questionNumber: 4,
    icfesCode: 'CN-6-04-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Densidad y flotabilidad de los cuerpos en líquidos',
    contextText: `Un recipiente cilíndrico contiene cuatro líquidos inmiscibles (que no se mezclan entre sí) y tres esferas sólidas. Las densidades de los líquidos son:
- Líquido 1 (superior): $0.7\\text{ g/cm}^3$
- Líquido 2: $0.9\\text{ g/cm}^3$
- Líquido 3 (Agua): $1.0\\text{ g/cm}^3$
- Líquido 4 (inferior): $1.3\\text{ g/cm}^3$

Se introduce una esfera sólida que tiene una densidad de $1.15\\text{ g/cm}^3$.`,
    statement: `¿En qué posición quedará ubicada la esfera sólida dentro del recipiente cilíndrico?`,
    options: [
      { number: 1, letter: 'A', text: 'Flotando en la superficie del Líquido 1' },
      { number: 2, letter: 'B', text: 'Sumergida entre el Líquido 3 (agua) y el Líquido 4' },
      { number: 3, letter: 'C', text: 'En el fondo del Líquido 4' },
      { number: 4, letter: 'D', text: 'Entre el Líquido 1 y el Líquido 2' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Predice la posición de flotación o hundimiento de un cuerpo comparando densidades relativas.',
    evidence: 'Aplica el principio de que los cuerpos se hunden en líquidos menos densos y flotan en líquidos más densos que ellos.',
    standard: 'Explico el principio de flotación a partir de la densidad de los materiales.',
    justification: 'La esfera tiene una densidad de $1.15\\text{ g/cm}^3$. Como su densidad es mayor que la de los líquidos 1 ($0.7$), 2 ($0.9$) y 3 ($1.0$), se hundirá a través de ellos. Pero como su densidad es menor que la del líquido 4 ($1.3\\text{ g/cm}^3$), flotará sobre él, quedando ubicada exactamente en la interfase entre el líquido 3 y el líquido 4.',
    invalidOptionsReasoning: {
      A: 'Para flotar en el Líquido 1 su densidad tendría que ser menor a $0.7\\text{ g/cm}^3$.',
      C: 'Para irse al fondo su densidad tendría que ser mayor a $1.3\\text{ g/cm}^3$.',
      D: 'La esfera es más densa que los líquidos 1 y 2, por lo que desciende a través de ellos.'
    },
    socraticHints: {
      recordar: '¿Cuándo un objeto se hunde o flota en un líquido?',
      comprender: 'Compara el valor $1.15$ con $1.0$ (agua) y con $1.3$ (líquido 4). ¿Entre cuáles dos valores numéricos se encuentra?',
      aplicar: 'El objeto atraviesa lo que sea menos denso que él y flota sobre lo que sea más denso.',
      analizar: '¿Por qué la interfase entre el Líquido 3 y el Líquido 4 es la posición de equilibrio hidrostático?'
    }
  },
  {
    id: 605,
    grade: 6,
    questionNumber: 5,
    icfesCode: 'CN-6-05-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Transformaciones de energía mecánica: Cinética y Potencial',
    contextText: `Una patinadora se desplaza en una pista en forma de "U" (medio tubo) sin fricción:
- Punto A: Punto más alto del borde izquierdo donde se detiene momentáneamente antes de descender.
- Punto B: Punto más bajo en el fondo del medio tubo.
- Punto C: Punto más alto del borde derecho.`,
    statement: `¿Cómo varían la energía potencial gravitacional ($E_p$) y la energía cinética ($E_c$) de la patinadora cuando desciende desde el Punto A hasta el Punto B?`,
    options: [
      { number: 1, letter: 'A', text: 'La energía potencial aumenta y la energía cinética disminuye' },
      { number: 2, letter: 'B', text: 'La energía potencial se transforma en energía cinética, alcanzando la máxima velocidad en B' },
      { number: 3, letter: 'C', text: 'Ambas energías se destruyen por completo' },
      { number: 4, letter: 'D', text: 'La energía mecánica total aumenta al doble' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica el principio de conservación de la energía mecánica en transformaciones de energía potencial a cinética.',
    evidence: 'Relaciona la pérdida de altura con la ganancia de velocidad en movimientos libres.',
    standard: 'Relaciono la energía y el movimiento en sistemas mecánicos cotidianos.',
    justification: 'Al estar en el punto más alto (A), la patinadora tiene máxima energía potencial ($E_p = mgh$) y velocidad cero ($E_c = 0$). A medida que desciende hacia B, pierde altura pero gana rapidez, transformándose la energía potencial gravitacional en energía cinética ($E_c = \\frac{1}{2}mv^2$), siendo máxima en B.',
    invalidOptionsReasoning: {
      A: 'Al descender pierde altura, por lo que la energía potencial disminuye, no aumenta.',
      C: 'La energía no se destruye según la Primera Ley de la Termodinámica.',
      D: 'La energía mecánica total permanece constante en ausencia de fricción.'
    },
    socraticHints: {
      recordar: '¿De qué depende la energía potencial gravitacional (altura) y la energía cinética (velocidad)?',
      comprender: '¿Qué le pasa a la altura y a la rapidez de la patinadora cuando baja al fondo de la pista?',
      aplicar: 'Recuerda el principio: la energía no se crea ni se destruye, solo se transforma.',
      analizar: '¿Qué opción describe la conversión de altura en velocidad máxima en el punto B?'
    }
  },
  {
    id: 606,
    grade: 6,
    questionNumber: 6,
    icfesCode: 'CN-6-06-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Intercambio gaseoso en el sistema respiratorio humano',
    contextText: `Durante la inhalación, el aire viaja por las fosas nasales, laringe, tráquea y bronquios hasta llegar a millones de diminutas cavidades esféricas con paredes sumamente delgadas rodeadas por una densa red de capilares sanguíneos llamadas alvéolos pulmonares.`,
    statement: `¿Qué proceso fundamental ocurre en los alvéolos pulmonares durante la hematosis?`,
    options: [
      { number: 1, letter: 'A', text: 'El estómago digiere los lípidos con bilis' },
      { number: 2, letter: 'B', text: 'El oxígeno ($O_2$) pasa por difusión simple del alvéolo a la sangre y el dióxido de carbono ($CO_2$) pasa de la sangre al alvéolo para ser exhalado' },
      { number: 3, letter: 'C', text: 'La sangre se convierte en orina concentrada' },
      { number: 4, letter: 'D', text: 'Los músculos esqueléticos producen glucógeno' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Describe el proceso de intercambio de gases en los alvéolos pulmonares y su transporte por el sistema circulatorio.',
    evidence: 'Explica la difusión de $O_2$ y $CO_2$ a través de la membrana alvéolo-capilar.',
    standard: 'Relaciono los sistemas digestivo, circulatorio, respiratorio y excretor en la nutrición humana.',
    justification: 'En los alvéolos pulmonares, el oxígeno presente en el aire inspirado difunde a través de la delgada pared alvéolo-capilar hacia los glóbulos rojos de la sangre (uniéndose a la hemoglobina), mientras que el dióxido de carbono de desecho difunde en sentido opuesto para ser expulsado en la espiración.',
    invalidOptionsReasoning: {
      A: 'La digestión de lípidos ocurre en el duodeno con la bilis, no en los pulmones.',
      C: 'La formación de orina ocurre en los riñones.',
      D: 'La producción de glucógeno ocurre en el hígado y tejido muscular.'
    },
    socraticHints: {
      recordar: '¿Qué gas entra a nuestros pulmones con el aire limpio y qué gas de desecho expulsamos?',
      comprender: '¿Por qué los alvéolos están cubiertos de diminutos vasos sanguíneos (capilares)?',
      aplicar: 'Identifica el intercambio de gases entre el aire del alvéolo y la sangre.',
      analizar: '¿Qué opción describe con exactitud el paso de $O_2$ a la sangre y $CO_2$ al aire alveolar?'
    }
  },
  {
    id: 607,
    grade: 6,
    questionNumber: 7,
    icfesCode: 'CN-6-07-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Métodos de separación de mezclas: Destilación de líquidos solubles',
    contextText: `Un químico tiene una mezcla homogénea de dos líquidos miscibles: alcohol etílico (punto de ebullición = 78 °C) y agua pura (punto de ebullición = 100 °C).`,
    statement: `¿Cuál es el método físico más adecuado para separar estos dos líquidos aprovechando la diferencia entre sus puntos de ebullición?`,
    options: [
      { number: 1, letter: 'A', text: 'Filtración con papel poroso' },
      { number: 2, letter: 'B', text: 'Destilación simple con matraz y condensador' },
      { number: 3, letter: 'C', text: 'Imantación con imán de neodimio' },
      { number: 4, letter: 'D', text: 'Tamizado con malla metálica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Selecciona métodos de separación adecuados para mezclas homogéneas de líquidos con diferentes puntos de ebullición.',
    evidence: 'Reconoce el montaje de destilación simple para la separación de soluciones líquidas.',
    standard: 'Identifico métodos para separar mezclas con base en las propiedades físicas de sus componentes.',
    justification: 'La destilación es el método físico que calienta la mezcla hasta que el componente más volátil (alcohol a 78 °C) se evapora primero, pasa por el tubo condensador refrigerado con agua fría, se condensa y se recolecta en estado líquido puro en otro recipiente.',
    invalidOptionsReasoning: {
      A: 'La filtración solo separa sólidos insolubles de líquidos, no líquidos disueltos entre sí.',
      C: 'La imantación requiere propiedades magnéticas férricas.',
      D: 'El tamizado separa partículas sólidas de diferente tamaño.'
    },
    socraticHints: {
      recordar: '¿A qué temperatura hierve el alcohol y a qué temperatura hierve el agua?',
      comprender: 'Si calientas la mezcla a 80 °C, ¿cuál de los dos líquidos se convertirá en vapor primero?',
      aplicar: 'Piensa en el equipo de laboratorio que calienta un líquido y luego lo enfría en un condensador.',
      analizar: '¿Qué nombre recibe esta técnica de separación por ebullición y condensación?'
    }
  },
  {
    id: 608,
    grade: 6,
    questionNumber: 8,
    icfesCode: 'CN-6-08-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Factores bióticos y abióticos en los ecosistemas de páramo',
    contextText: `En el páramo del Parque Nacional Natural Los Nevados (cerca al Nevado del Tolima), a 4.000 metros sobre el nivel del mar, se registran temperaturas que oscilan entre 2 °C y 12 °C, vientos helados intensos, alta radiación ultravioleta y suelos esponjosos ricos en musgos y frailejones (*Espeletia*).`,
    statement: `¿Cuál de las siguientes agrupaciones contiene EXCLUSIVAMENTE factores abióticos del ecosistema del páramo?`,
    options: [
      { number: 1, letter: 'A', text: 'Frailejones, cóndor andino y bacterias del suelo' },
      { number: 2, letter: 'B', text: 'Temperatura, radiación solar, humedad ambiental y vientos' },
      { number: 3, letter: 'C', text: 'Musgos, venados de páramo y agua líquida' },
      { number: 4, letter: 'D', text: 'Osos de anteojos, rocas y pastos de páramo' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Distingue entre componentes bióticos (seres vivos) y componentes abióticos (fisicoquímicos) de un ecosistema.',
    evidence: 'Clasifica variables climáticas y fisicoquímicas como factores abióticos.',
    standard: 'Identifico y describo factores bióticos y abióticos en un ecosistema.',
    justification: 'Los factores abióticos son los componentes físicos y químicos no vivos del ambiente que determinan las condiciones del hábitat (temperatura, luz, presión, humedad, viento y suelo mineral). Las plantas, animales y microorganismos son factores bióticos.',
    invalidOptionsReasoning: {
      A: 'Frailejones y cóndor son seres vivos (factores bióticos).',
      C: 'Musgos y venados son seres vivos.',
      D: 'Osos y pastos son seres vivos.'
    },
    socraticHints: {
      recordar: '¿Qué significa el prefijo "a-" en abiótico (sin vida)?',
      comprender: '¿Cuáles elementos del ecosistema son condiciones físicas y climáticas que no tienen células vivas?',
      aplicar: 'Descarta cualquier opción que mencione plantas, animales o bacterias.',
      analizar: '¿Qué opción contiene únicamente variables fisicoquímicas y climáticas?'
    }
  },
  {
    id: 609,
    grade: 6,
    questionNumber: 9,
    icfesCode: 'CN-6-09-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Capas de la atmósfera terrestre y la capa de ozono',
    contextText: `La atmósfera terrestre está dividida en capas según su temperatura y composición:
1. Troposfera: Capa inferior (0 a 12 km) donde ocurren los fenómenos meteorológicos (lluvia, nubes, viento) y se concentra el oxígeno que respiramos.
2. Estratosfera: Capa ubicada entre los 12 y 50 km de altitud, donde se encuentra una alta concentración de gas ozono ($O_3$).
3. Mesosfera y Termosfera: Capas superiores donde se desintegran los meteoritos y se forman las auroras.`,
    statement: `¿Cuál es la función vital que cumple la capa de ozono ($O_3$) ubicada en la estratosfera para la vida en la Tierra?`,
    options: [
      { number: 1, letter: 'A', text: 'Generar la lluvia y las tormentas eléctricas en los valles' },
      { number: 2, letter: 'B', text: 'Absorber la mayor parte de la radiación ultravioleta de alta energía (UV-B y UV-C) procedente del Sol' },
      { number: 3, letter: 'C', text: 'Enfriar el centro rocoso del planeta Tierra' },
      { number: 4, letter: 'D', text: 'Producir oxígeno para los peces marinos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica la función protectora de la capa de ozono frente a la radiación ultravioleta perjudicial.',
    evidence: 'Reconoce la ubicación y el rol bioprotector del ozono estratosférico.',
    standard: 'Reconozco la estructura de la atmósfera y su papel en el sostenimiento de la vida.',
    justification: 'Las moléculas de ozono ($O_3$) en la estratosfera absorben entre el 97% y el 99% de la radiación ultravioleta solar perjudicial, evitando que cause daños genéticos (mutaciones en el ADN), cáncer de piel y destrucción de tejidos biológicos en la superficie terrestre.',
    invalidOptionsReasoning: {
      A: 'El clima y las tormentas se forman en la troposfera, no en la capa de ozono.',
      C: 'El núcleo y manto terrestre no dependen del ozono atmosférico.',
      D: 'El ozono estratosférico no aporta oxígeno directo a los océanos.'
    },
    socraticHints: {
      recordar: '¿Qué tipo de rayos solares dañinos frena la capa de ozono?',
      comprender: '¿Por qué los científicos alertan sobre el daño de la radiación UV en el ADN de los seres vivos?',
      aplicar: 'Relaciona la estratosfera y el gas $O_3$ con el escudo protector contra la radiación.',
      analizar: '¿Qué opción formula la protección UV con total rigor científico?'
    }
  },
  {
    id: 610,
    grade: 6,
    questionNumber: 10,
    icfesCode: 'CN-6-10-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tipos de nutrición: Organismos autótrofos y heterótrofos',
    contextText: `En una laguna cerca a Ibagué coexisten diferentes organismos:
- Microalgas verdes (*Chlorella*): Captan luz solar y $CO_2$ para sintetizar sus propias moléculas orgánicas ricas en energía.
- Paramecios y larvas de mosquito: Ingieren microalgas y bacterias del agua para obtener materia y energía.
- Hongos descomponedores: Absorben nutrientes orgánicos secretando enzimas sobre materia en descomposición.`,
    statement: `¿Cómo se clasifican respectivamente las microalgas y los paramecios según su modo de nutrición?`,
    options: [
      { number: 1, letter: 'A', text: 'Microalgas: Heterótrofas; Paramecios: Autótrofos' },
      { number: 2, letter: 'B', text: 'Microalgas: Autótrofas fotosintetizadoras; Paramecios: Heterótrofos consumidores' },
      { number: 3, letter: 'C', text: 'Ambos son organismos autótrofos quimiosintéticos' },
      { number: 4, letter: 'D', text: 'Ambos son descomponedores de celulosa' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Distingue entre organismos autótrofos y heterótrofos con base en su fuente de carbono y energía.',
    evidence: 'Clasifica productores fotosintéticos y consumidores.',
    standard: 'Comparo mecanismos de obtención de energía en seres vivos.',
    justification: 'Los organismos autótrofos (como las algas y plantas) fabrican su propio alimento orgánico a partir de compuestos inorgánicos y luz solar. Los organismos heterótrofos (como los paramecios, animales y hongos) deben incorporar materia orgánica ya elaborada consumiendo a otros seres vivos.',
    invalidOptionsReasoning: {
      A: 'Invierte las definiciones de nutrición.',
      C: 'Los paramecios no pueden sintetizar su alimento por quimiosíntesis ni fotosíntesis.',
      D: 'Las microalgas no son organismos descomponedores, son productores primarios.'
    },
    socraticHints: {
      recordar: '¿Qué significa "auto" (por sí mismo) y "trofos" (alimentación)?',
      comprender: '¿Quién produce su propio alimento con luz solar y quién tiene que cazar o comerse a otro organismo?',
      aplicar: 'Clasifica a las microalgas (productores) y a los paramecios (consumidores).',
      analizar: '¿Qué opción refleja con exactitud la clasificación correcta?'
    }
  },
  {
    id: 611,
    grade: 6,
    questionNumber: 11,
    icfesCode: 'CN-6-11-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Temperatura, calor y equilibrio térmico',
    contextText: `Un recipiente térmicamente aislado contiene 200 mL de agua caliente a 80 °C. Se le agregan 200 mL de agua fría a 20 °C y se mezclan bien durante 5 minutos.`,
    statement: `Suponiendo que no hay pérdidas de calor con el ambiente, ¿cuál será aproximadamente la temperatura final de equilibrio de la mezcla?`,
    options: [
      { number: 1, letter: 'A', text: '100 °C' },
      { number: 2, letter: 'B', text: '50 °C' },
      { number: 3, letter: 'C', text: '20 °C' },
      { number: 4, letter: 'D', text: '0 °C' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Calcula la temperatura de equilibrio térmico resultante de la mezcla de masas iguales de la misma sustancia a diferentes temperaturas.',
    evidence: 'Aplica el principio de que el calor cedido por el cuerpo caliente es igual al calor absorbido por el cuerpo frío.',
    standard: 'Reconozco el equilibrio térmico como el estado en el que dos cuerpos igualan su temperatura.',
    justification: 'Al mezclarse masas iguales de agua ($m_1 = m_2$) con el mismo calor específico, el calor cedido por el agua caliente ($Q_{cedido} = m c (80 - T_e)$) es igual al calor absorbido por la fría ($Q_{absorbido} = m c (T_e - 20)$). Resolviendo: $80 - T_e = T_e - 20 \\Rightarrow 2 T_e = 100 \\Rightarrow T_e = 50\\text{ }^\\circ\\text{C}$.',
    invalidOptionsReasoning: {
      A: '100 °C violaría la conservación de la energía; la mezcla no puede ser más caliente que el líquido inicial.',
      C: '20 °C ignoraría el calor aportado por los 200 mL de agua caliente.',
      D: '0 °C es el punto de congelación y no se extrajo calor del sistema aislado.'
    },
    socraticHints: {
      recordar: '¿Hacia dónde fluye el calor: del cuerpo caliente al frío o al revés?',
      comprender: 'Si mezclas partes iguales de agua muy caliente y agua muy fría, ¿la temperatura final estará en un punto intermedio?',
      aplicar: 'Calcula el promedio simple entre 80 °C y 20 °C: $(80 + 20) / 2$.',
      analizar: '¿Qué valor numérico corresponde exactamente a la temperatura de equilibrio térmico?'
    }
  },
  {
    id: 612,
    grade: 6,
    questionNumber: 12,
    icfesCode: 'CN-6-12-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tratamiento de aguas residuales y potabilización',
    contextText: `La empresa de acueducto y alcantarillado de Ibagué capta agua cruda del río Combeima para potabilizarla. El proceso incluye cuatro etapas principales:
1. Desarenado y tamizado de sólidos gruesos.
2. Coagulación y floculación (adición de sulfato de aluminio para agrupar partículas finas en grumos o flóculos pesados).
3. Sedimentación y filtración por lechos de arena y carbón activado.
4. Desinfección con cloro gaseoso o hipoclorito.`,
    statement: `¿Cuál es el objetivo específico de la etapa final de desinfección con cloro?`,
    options: [
      { number: 1, letter: 'A', text: 'Eliminar hojas y ramas flotantes' },
      { number: 2, letter: 'B', text: 'Destruir microorganismos patógenos (bacterias, virus y parásitos) que causan enfermedades gastrointestinales' },
      { number: 3, letter: 'C', text: 'Separar la arena del fondo' },
      { number: 4, letter: 'D', text: 'Aumentar la temperatura del agua para que hierva' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Reconoce la importancia de los procesos químicos y biológicos en el saneamiento y potabilización del agua para la salud pública.',
    evidence: 'Explica el papel del cloro en la eliminación de agentes infecciosos del agua potable.',
    standard: 'Analizo el impacto de las tecnologías de potabilización del agua en la salud de las comunidades.',
    justification: 'La cloración es el método de desinfección química más extendido que oxida y destruye las membranas y enzimas celulares de bacterias (como *Escherichia coli*, *Salmonella*, *Vibrio cholerae*) y virus, haciendo el agua biológicamente segura para el consumo humano.',
    invalidOptionsReasoning: {
      A: 'Las ramas y hojas se retienen en las rejillas mecánicas de desarenado inicial.',
      C: 'La arena se sedimenta físicamente por gravedad.',
      D: 'La desinfección con cloro se realiza a temperatura ambiente sin ebullición.'
    },
    socraticHints: {
      recordar: '¿Por qué no debemos tomar agua directamente de un río sin tratar?',
      comprender: '¿Qué agentes invisibles al ojo humano pueden enfermarnos si el agua no se desinfecta?',
      aplicar: 'Relaciona el uso del cloro con la eliminación de microbios y bacterias patógenas.',
      analizar: '¿Qué opción resalta el impacto sanitario en la prevención de infecciones?'
    }
  },
  {
    id: 613,
    grade: 6,
    questionNumber: 13,
    icfesCode: 'CN-6-13-EF',
    hasDiagram: true,
    diagramType: 'table',
    title: 'Propiedades periódicas: Metales, No metales y Metaloides',
    contextText: `Se evalúan las propiedades físicas y químicas de cuatro elementos de la tabla periódica:
- Elemento 1 (Cobre): Brillo característico, alta conductividad eléctrica y térmica, maleable y dúctil.
- Elemento 2 (Azufre): Sólido opaco, quebradizo, mal conductor de la electricidad y del calor.
- Elemento 3 (Silicio): Semiconductor de la electricidad con propiedades intermedias.
- Elemento 4 (Helio): Gas inerte monoatómico no reactivo.`,
    statement: `¿Cómo se clasifican respectivamente los elementos 1, 2 y 3 en la tabla periódica?`,
    options: [
      { number: 1, letter: 'A', text: '1: No metal, 2: Metal, 3: Gas noble' },
      { number: 2, letter: 'B', text: '1: Metal, 2: No metal, 3: Metaloide (Semimetal)' },
      { number: 3, letter: 'C', text: '1: Metaloide, 2: No metal, 3: Metal' },
      { number: 4, letter: 'D', text: 'Los tres son metales alcalinos reactivos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Clasifica los elementos químicos en metales, no metales y metaloides a partir de sus propiedades conductoras y mecánicas.',
    evidence: 'Distingue metales dúctiles de no metales quebradizos y semimetales semiconductores.',
    standard: 'Ubico y clasifico elementos en la tabla periódica con base en sus propiedades.',
    justification: 'Los metales (cobre) son brillantes, dúctiles y conducen calor y electricidad. Los no metales (azufre) son aislantes térmicos/eléctricos y quebradizos. Los metaloides (silicio) poseen propiedades intermedias y son semiconductores clave en la microelectrónica.',
    invalidOptionsReasoning: {
      A: 'El cobre es un metal por excelencia.',
      C: 'Invierte las clasificaciones del cobre y el silicio.',
      D: 'El azufre y el silicio no son metales alcalinos.'
    },
    socraticHints: {
      recordar: '¿Por qué los cables eléctricos de las casas se fabrican de cobre?',
      comprender: '¿Qué tipo de elemento es el azufre quebradizo y qué es el silicio usado en chips de computador?',
      aplicar: 'Asocia Metal (Cobre) - No metal (Azufre) - Metaloide (Silicio).',
      analizar: '¿Cuál es la opción que contiene este orden exacto?'
    }
  },
  {
    id: 614,
    grade: 6,
    questionNumber: 14,
    icfesCode: 'CN-6-14-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Relaciones interespecíficas en la comunidad biológica',
    contextText: `En la naturaleza se observan distintas interacciones entre especies diferentes:
- Interacción 1: Las abejas obtienen néctar de las flores y a cambio transportan el polen garantizando la reproducción de la planta (ambas especies se benefician).
- Interacción 2: Una garrapata se adhiere a la piel de una vaca alimentándose de su sangre y transmitiéndole parásitos (una especie se beneficia y la otra resulta perjudicada).
- Interacción 3: Las orquídeas crecen sobre las ramas de árboles altos para recibir luz sin dañar ni beneficiar al árbol (una se beneficia y la otra no se afecta).`,
    statement: `¿Cuáles son los nombres ecológicos correctos para las interacciones 1, 2 y 3?`,
    options: [
      { number: 1, letter: 'A', text: '1: Parasitismo, 2: Mutualismo, 3: Depredación' },
      { number: 2, letter: 'B', text: '1: Mutualismo, 2: Parasitismo, 3: Comensalismo' },
      { number: 3, letter: 'C', text: '1: Comensalismo, 2: Mutualismo, 3: Parasitismo' },
      { number: 4, letter: 'D', text: '1: Competencia, 2: Simbiosis, 3: Parasitismo' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Identifica y clasifica las relaciones interespecíficas (mutualismo, parasitismo, comensalismo, depredación) en ecosistemas.',
    evidence: 'Distingue interacciones biológicas según el beneficio (+/+), perjuicio (+/-) o neutralidad (+/0) de las partes.',
    standard: 'Describo relaciones interespecíficas e intraespecíficas en las comunidades biológicas.',
    justification: 'Mutualismo (+/+) beneficia a ambas especies (abeja-flor). Parasitismo (+/-) beneficia al parásito perjudicando al hospedero (garrapata-vaca). Comensalismo (+/0) beneficia a una especie sin afectar positiva ni negativamente a la otra (orquídea-árbol).',
    invalidOptionsReasoning: {
      A: 'La abeja y la flor no es parasitismo.',
      C: 'La interacción 1 no es comensalismo sino mutualismo recíproco.',
      D: 'La interacción 1 no es una competencia destructiva.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama la relación cuando ambos seres vivos ganan (+/+)?',
      comprender: '¿Cómo se llama cuando uno vive a expensas de otro haciéndole daño (+/-)?',
      aplicar: 'Empareja los 3 casos: 1 = Mutualismo, 2 = Parasitismo, 3 = Comensalismo.',
      analizar: '¿Qué opción presenta los tres términos ecológicos en el orden exacto?'
    }
  },
  {
    id: 615,
    grade: 6,
    questionNumber: 15,
    icfesCode: 'CN-6-15-EV',
    hasDiagram: true,
    diagramType: 'bar_chart',
    title: 'Indagación y diseño experimental: Tasa de fotosíntesis en planta acuática Elodea',
    contextText: `Un grupo de estudiantes de grado 6° mide la tasa de fotosíntesis de una planta acuática *Elodea* sumergida en agua con bicarbonato de sodio. Colocan una lámpara a diferentes distancias de la planta y cuentan el número de burbujas de oxígeno ($O_2$) desprendidas por minuto:
- A 10 cm de distancia: 45 burbujas/min.
- A 25 cm de distancia: 28 burbujas/min.
- A 50 cm de distancia: 14 burbujas/min.
- A 100 cm de distancia: 4 burbujas/min.`,
    statement: `¿Cuál es la conclusión correcta que se deriva directamente de los datos experimentales obtenidos?`,
    options: [
      { number: 1, letter: 'A', text: 'A mayor intensidad lumínica (menor distancia a la lámpara), mayor es la tasa de fotosíntesis y producción de oxígeno' },
      { number: 2, letter: 'B', text: 'La planta produce más oxígeno en completa oscuridad' },
      { number: 3, letter: 'C', text: 'La distancia de la lámpara no influye en la producción de burbujas' },
      { number: 4, letter: 'D', text: 'El oxígeno desprendido proviene exclusivamente del plástico del vaso' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Interpreta tendencias en tablas y gráficas experimentales relacionando la variable independiente (distancia/luz) con la dependiente (producción de $O_2$).',
    evidence: 'Concluye que el aumento de radiación luminosa incrementa la actividad fotosintética.',
    standard: 'Formulo conclusiones coherentes con los datos obtenidos en investigaciones experimentales.',
    justification: 'Al acercar la lámpara a 10 cm, la intensidad lumínica que incide sobre los cloroplastos es máxima, lo que acelera la fase luminosa de la fotosíntesis produciendo 45 burbujas de $O_2$ por minuto. A 100 cm la luz es débil y la producción cae a 4 burbujas.',
    invalidOptionsReasoning: {
      B: 'A mayor distancia (menos luz) la producción disminuyó notablemente.',
      C: 'Los datos muestran una variación drástica de 4 a 45 burbujas/min.',
      D: 'El oxígeno es un producto biológico de la fotólisis del agua en la planta.'
    },
    socraticHints: {
      recordar: '¿Qué representan las burbujas que salen de la planta acuática?',
      comprender: '¿Cuándo salieron más burbujas: cuando la lámpara estaba muy cerca (10 cm) o muy lejos (100 cm)?',
      aplicar: 'Relaciona la cercanía de la luz con la energía disponible para hacer fotosíntesis.',
      analizar: '¿Qué opción resume la relación directa entre mayor luz y mayor producción de oxígeno?'
    }
  },
  {
    id: 616,
    grade: 6,
    questionNumber: 16,
    icfesCode: 'CN-6-16-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Fuerzas de contacto y fuerzas a distancia',
    contextText: `En la vida diaria actúan diferentes tipos de fuerzas:
1. Una persona empuja una caja pesada sobre el piso aplicando una fuerza con sus brazos.
2. Una manzana madura se desprende del árbol y cae verticalmente hacia el suelo atraída por la Tierra.
3. Un peine de plástico frotado contra el cabello atrae pequeños trozos de papel sin tocarlos.`,
    statement: `¿Cómo se clasifican respectivamente las fuerzas presentes en las situaciones 1, 2 y 3?`,
    options: [
      { number: 1, letter: 'A', text: '1: Fuerza a distancia; 2: Fuerza de contacto; 3: Fuerza de contacto' },
      { number: 2, letter: 'B', text: '1: Fuerza de contacto; 2: Fuerza a distancia (gravitacional); 3: Fuerza a distancia (electrostática)' },
      { number: 3, letter: 'C', text: 'Las tres son fuerzas de contacto mecánicas' },
      { number: 4, letter: 'D', text: 'Las tres son fuerzas magnéticas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Distingue entre fuerzas que requieren contacto físico directo y fuerzas que actúan a distancia mediante campos (gravitacional, electrostático, magnético).',
    evidence: 'Clasifica empujes como fuerzas de contacto y gravedad/electrostática como fuerzas a distancia.',
    standard: 'Clasifico las fuerzas según su forma de interacción en fuerzas de contacto y a distancia.',
    justification: 'La fuerza muscular al empujar la caja requiere contacto físico directo entre las superficies. La gravedad (caída de la manzana) y la fuerza electrostática (peine cargado) actúan a distancia a través de campos invisibles sin necesidad de contacto.',
    invalidOptionsReasoning: {
      A: 'Empujar con los brazos no es una fuerza a distancia.',
      C: 'La gravedad y la atracción electrostática actúan a través del espacio sin contacto.',
      D: 'La manzana que cae no está actuando por magnetismo.'
    },
    socraticHints: {
      recordar: '¿Qué es una fuerza de contacto y qué es una fuerza que actúa a distancia?',
      comprender: '¿Necesita la Tierra tocar la manzana con una cuerda para atraerla hacia el suelo?',
      aplicar: 'Clasifica: 1 (empuje físico), 2 (gravedad terrestre), 3 (cargas eléctricas estáticas).',
      analizar: '¿Cuál es la opción correcta que empareja contacto con distancia?'
    }
  },
  {
    id: 617,
    grade: 6,
    questionNumber: 17,
    icfesCode: 'CN-6-17-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'El ciclo del carbono en la biosfera',
    contextText: `El dióxido de carbono ($CO_2$) atmosférico ingresa a los seres vivos a través de la fotosíntesis realizada por plantas y algas. Luego, el carbono regresa a la atmósfera mediante tres vías principales:
1. La respiración celular de plantas, animales y microorganismos.
2. La descomposición bacteriana y fúngica de la materia orgánica muerta.
3. La combustión de madera y combustibles fósiles (carbón, petróleo y gas natural).`,
    statement: `Si se produce una deforestación masiva en una región talando miles de hectáreas de bosque nativo, ¿cuál será el impacto inmediato sobre el ciclo del carbono?`,
    options: [
      { number: 1, letter: 'A', text: 'Disminuirá la captación de $CO_2$ atmosférico, aumentando la concentración de gases de efecto invernadero en la atmósfera' },
      { number: 2, letter: 'B', text: 'Aumentará la producción global de oxígeno por las plantas taladas' },
      { number: 3, letter: 'C', text: 'El carbono desaparecerá de la faz de la Tierra' },
      { number: 4, letter: 'D', text: 'La atmósfera se enfriará de forma repentina' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el impacto de la deforestación y la pérdida de sumideros vegetales en la acumulación de $CO_2$ y el cambio climático.',
    evidence: 'Relaciona la pérdida de biomasa vegetal con la menor captura de carbono atmosférico.',
    standard: 'Explico los ciclos biogeoquímicos y cómo las actividades humanas alteran su equilibrio natural.',
    justification: 'Los árboles y bosques actúan como gigantescos sumideros de carbono que retienen $CO_2$ en sus troncos y ramas. Al talarlos y quemarlos, se detiene la fotosíntesis captadora y se liberan toneladas de carbono almacenado a la atmósfera.',
    invalidOptionsReasoning: {
      A: 'La opción A es la correcta.',
      B: 'Los árboles talados y muertos ya no pueden realizar fotosíntesis ni producir oxígeno.',
      C: 'La materia no desaparece, cambia de reservorio acumulándose en el aire.',
      D: 'El incremento de $CO_2$ causa calentamiento global, no enfriamiento.'
    },
    socraticHints: {
      recordar: '¿Qué gas absorben los árboles vivos durante el día para crecer?',
      comprender: 'Si talas y quemas los árboles, ¿quién absorberá ese dióxido de carbono sobrante en el aire?',
      aplicar: 'Evalúa la acumulación de $CO_2$ y su efecto de calentamiento en la atmósfera.',
      analizar: '¿Qué opción describe la reducción en la absorción y el consecuente incremento del efecto invernadero?'
    }
  },
  {
    id: 618,
    grade: 6,
    questionNumber: 18,
    icfesCode: 'CN-6-18-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ecosistemas estratégicos: Importancia de los páramos en la regulación hídrica',
    contextText: `Los páramos de Colombia albergan frailejones y colchones de musgo *Sphagnum* capaces de retener hasta 40 veces su propio peso en agua de la niebla condensada. Esta agua es liberada lentamente durante todo el año formando manantiales que alimentan los ríos que abastecen a millones de personas, como el río Combeima y el río Coello en el departamento del Tolima.`,
    statement: `¿Por qué los páramos son considerados ecosistemas estratégicos irreemplazables para la seguridad hídrica regional?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque son terrenos ideales para construir fábricas de plástico' },
      { number: 2, letter: 'B', text: 'Porque actúan como esponjas naturales que regulan el caudal de los ríos y garantizan el suministro constante de agua potable en épocas de sequía' },
      { number: 3, letter: 'C', text: 'Porque en ellos el agua no se evapora jamás' },
      { number: 4, letter: 'D', text: 'Porque no contienen ninguna especie biológica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Argumenta sobre la importancia ecológica y social de la conservación de los páramos como reguladores del ciclo hidrológico.',
    evidence: 'Reconoce la vegetación de páramo como captadora de humedad de niebla y reguladora de cuencas.',
    standard: 'Tomo decisiones responsables frente a la protección de ecosistemas estratégicos regionales.',
    justification: 'La estructura esponjosa de la vegetación y suelos de páramo retiene el agua de las precipitaciones y la niebla, infiltrándola lentamente hacia los acuíferos y corrientes fluviales de forma constante, evitando crecientes destructivas en invierno y manteniendo el caudal de agua dulce en verano.',
    invalidOptionsReasoning: {
      A: 'La urbanización e industrialización destruyen la fragilidad ecológica del páramo.',
      C: 'El agua en el páramo sí se evapora y sublima de acuerdo con las leyes físicas.',
      D: 'Los páramos poseen una altísima biodiversidad con gran número de especies endémicas.'
    },
    socraticHints: {
      recordar: '¿Cómo se comportan los musgos y frailejones con la niebla de la montaña?',
      comprender: '¿Por qué Ibagué y otras ciudades dependen del páramo para tener agua potable en los grifos?',
      aplicar: 'Piensa en la metáfora de la "esponja natural" que almacena agua y la suelta poco a poco.',
      analizar: '¿Qué opción argumenta de forma completa la función reguladora del recurso hídrico?'
    }
  },
  {
    id: 619,
    grade: 6,
    questionNumber: 19,
    icfesCode: 'CN-6-19-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tejidos vegetales: Transporte en xilema y floema',
    contextText: `Las plantas vasculares superiores poseen dos tejidos conductores especializados:
- Tejido 1 (Xilema): Formado por células tubulares muertas y lignificadas (traqueidas y vasos) que transportan agua y sales minerales disueltas (sabia bruta) desde las raíces hacia las hojas en sentido ascendente.
- Tejido 2 (Floema): Formado por células vivas (tubos cribosos) que transportan azúcares y savia elaborada desde las hojas fotosintéticas hacia todas las partes de la planta.`,
    statement: `Si un insecto parásito perfora y destruye exclusivamente los vasos del floema en el tallo de un arbusto, ¿cuál será la consecuencia directa para la planta?`,
    options: [
      { number: 1, letter: 'A', text: 'Las raíces no podrán absorber agua del suelo' },
      { number: 2, letter: 'B', text: 'Los azúcares producidos en las hojas no podrán distribuirse hacia las raíces y frutos, provocando la inanición de esos órganos' },
      { number: 3, letter: 'C', text: 'La planta perderá instantáneamente su color verde' },
      { number: 4, letter: 'D', text: 'Las hojas dejarán de recibir dióxido de carbono del aire' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Diferencia las funciones del xilema y del floema en el transporte de savia bruta y savia elaborada en plantas vasculares.',
    evidence: 'Explica las consecuencias fisiológicas de la interrupción del flujo de carbohidratos en el floema.',
    standard: 'Relaciono los tejidos vegetales con las funciones de nutrición y transporte en plantas.',
    justification: 'El floema es el tejido vascular encargado de la translocación de la savia elaborada (sacarosa y nutrientes orgánicos sintetizados en las hojas) hacia los sumideros metabólicos como raíces, tallos no fotosintéticos y frutos. Al bloquearse, las raíces mueren de hambre al no recibir glucosa.',
    invalidOptionsReasoning: {
      A: 'El agua y las sales minerales ascienden por el xilema, no por el floema.',
      C: 'La clorofila sigue en las hojas; el problema es el transporte de azúcares.',
      D: 'El $CO_2$ entra por los estomas foliares, no por el floema.'
    },
    socraticHints: {
      recordar: '¿Qué transporta el xilema (agua/minerales) y qué transporta el floema (azúcar elaborada)?',
      comprender: '¿Quién necesita el azúcar fabricada en las hojas para sobrevivir bajo tierra (las raíces)?',
      aplicar: 'Si se corta el tubo que lleva el alimento desde las hojas, ¿qué órganos quedan desnutridos?',
      analizar: '¿Qué opción señala la falta de distribución de carbohidratos producidos por fotosíntesis?'
    }
  },
  {
    id: 620,
    grade: 6,
    questionNumber: 20,
    icfesCode: 'CN-6-20-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Modelos atómicos y partículas subatómicas fundamentales',
    contextText: `Un átomo neutro de carbono-12 ($^{12}_{6}C$) tiene un número atómico $Z = 6$ y un número de masa $A = 12$.`,
    statement: `¿Cuál es el número exacto de protones, neutrones y electrones que componen este átomo neutro?`,
    options: [
      { number: 1, letter: 'A', text: '6 protones, 12 neutrones y 6 electrones' },
      { number: 2, letter: 'B', text: '6 protones, 6 neutrones y 6 electrones' },
      { number: 3, letter: 'C', text: '12 protones, 6 neutrones y 12 electrones' },
      { number: 4, letter: 'D', text: '6 protones, 0 neutrones y 6 electrones' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Determina el número de partículas subatómicas (protones, neutrones y electrones) en átomos neutros a partir de Z y A.',
    evidence: 'Aplica las relaciones $p^+ = Z$, $e^- = Z$ (en átomos neutros) y $n^0 = A - Z$.',
    standard: 'Describo el átomo como la unidad básica de la materia constituida por protones, neutrones y electrones.',
    justification: 'El número atómico $Z = 6$ indica 6 protones en el núcleo. Por ser un átomo neutro, tiene igual número de electrones ($e^- = 6$). El número de neutrones se calcula restando el número atómico del número de masa: $n^0 = A - Z = 12 - 6 = 6$ neutrones.',
    invalidOptionsReasoning: {
      A: '12 es el número de masa total ($p^+ + n^0$), no el número exclusivo de neutrones.',
      C: '12 protones correspondería al magnesio ($Z=12$), no al carbono.',
      D: 'El carbono-12 sí posee 6 neutrones que estabilizan el núcleo.'
    },
    socraticHints: {
      recordar: '¿Qué representa el número atómico Z y qué representa la masa atómica A?',
      comprender: '¿Cómo se halla la cantidad de neutrones restando A menos Z?',
      aplicar: 'Calcula: Protones = 6; Electrones (neutro) = 6; Neutrones = 12 - 6 = 6.',
      analizar: '¿Qué opción contiene el trío 6 protones, 6 neutrones y 6 electrones?'
    }
  }
];
