// Banco Oficial ICFES Evaluar para Avanzar / Saber 11° - Grado 10° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico - Química & Física, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_10: Question[] = [
  {
    id: 1001,
    grade: 10,
    questionNumber: 1,
    icfesCode: 'CN-10-01-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estequiometría de gases y Reactivo Límite',
    contextText: `En la síntesis industrial del amoníaco por el proceso Haber-Bosch:
$$\\text{N}_{2(g)} + 3\\text{ H}_{2(g)} \\longrightarrow 2\\text{ NH}_{3(g)}$$
En un reactor cerrado se mezclan inicialmente $2.0\\text{ moles}$ de gas nitrógeno ($\text{N}_2$) y $3.0\\text{ moles}$ de gas hidrógeno ($\text{H}_2$), permitiendo que la reacción transcurra hasta el agotamiento completo del reactivo límite.`,
    statement: `¿Cuál es el reactivo límite y cuántos moles de amoníaco ($\text{NH}_3$) se forman como máximo?`,
    options: [
      { number: 1, letter: 'A', text: 'Reactivo límite: $\\text{N}_2$; Moles de $\\text{NH}_3$ formados: $4.0\\text{ moles}$' },
      { number: 2, letter: 'B', text: 'Reactivo límite: $\\text{H}_2$; Moles de $\\text{NH}_3$ formados: $2.0\\text{ moles}$' },
      { number: 3, letter: 'C', text: 'Reactivo límite: $\\text{NH}_3$; Moles de $\\text{NH}_3$ formados: $5.0\\text{ moles}$' },
      { number: 4, letter: 'D', text: 'Ninguno es límite porque se consumen ambos totalmente' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Identifica el reactivo límite en una reacción química y calcula la cantidad máxima estequiométrica de producto obtenido.',
    evidence: 'Compara la relación molar estequiométrica ($1:3$) con las cantidades iniciales dadas.',
    standard: 'Realizo cálculos estequiométricos de reactivo límite y rendimiento en reacciones químicas.',
    justification: 'Por estequiometría, $1\\text{ mol de N}_2$ requiere $3\\text{ moles de H}_2$. Para consumir los $2.0\\text{ moles de N}_2$ se requerirían $2.0 \\times 3 = 6.0\\text{ moles de H}_2$, pero solo hay $3.0\\text{ moles}$. Por tanto, el $\\text{H}_2$ se agota primero (reactivo límite). Con $3.0\\text{ moles de H}_2$: $\\text{Moles NH}_3 = 3.0\\text{ moles H}_2 \\times \\frac{2\\text{ moles NH}_3}{3\\text{ moles H}_2} = 2.0\\text{ moles de NH}_3$.',
    invalidOptionsReasoning: {
      A: 'El $\\text{N}_2$ está en exceso (sobra 1.0 mol sin reaccionar).',
      C: 'El amoníaco es el producto formado, no un reactivo de partida.',
      D: 'La relación molar inicial ($2:3 = 0.66$) no coincide con la proporción estequiométrica requerida ($1:3 = 0.33$).'
    },
    socraticHints: {
      recordar: '¿Cuál es la proporción entre $\\text{N}_2$ y $\\text{H}_2$ según los coeficientes de la ecuación ($1 : 3$)?',
      comprender: 'Si tienes $2\\text{ moles de N}_2$, ¿cuánto $\\text{H}_2$ necesitarías para gastarlo todo ($6\\text{ moles}$)? ¿Tienes esa cantidad?',
      aplicar: 'Calcula cuánto amoníaco se produce con los $3\\text{ moles de H}_2$ disponibles.',
      analizar: '¿Qué opción señala al $\\text{H}_2$ como reactivo límite y la producción de $2.0\\text{ moles de NH}_3$?'
    }
  },
  {
    id: 1002,
    grade: 10,
    questionNumber: 2,
    icfesCode: 'CN-10-02-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Dinámica de planos inclinados y Fuerza de rozamiento',
    contextText: `Un bloque de masa $m = 10\\text{ kg}$ se encuentra sobre un plano inclinado que forma un ángulo $\\theta = 30^\\circ$ con la horizontal. La componente del peso paralela al plano que tiende a deslizar el bloque hacia abajo es:
$$P_x = m \\cdot g \\cdot \\sin(30^\\circ) = 10\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0.5 = 50\\text{ N}$$
La fuerza de fricción estática máxima entre el bloque y la superficie del plano es $f_{s,\\text{máx}} = 70\\text{ N}$.`,
    statement: `¿Cuál es el estado de movimiento del bloque y qué valor tiene la fuerza de fricción estática real que actúa sobre él?`,
    options: [
      { number: 1, letter: 'A', text: 'El bloque desciende con aceleración de $5\\text{ m/s}^2$ y la fricción es de $70\\text{ N}$' },
      { number: 2, letter: 'B', text: 'El bloque permanece en reposo estático en equilibrio, y la fuerza de fricción estática real es de exactamente $50\\text{ N}$ hacia arriba del plano' },
      { number: 3, letter: 'C', text: 'El bloque asciende hacia la cúspide del plano' },
      { number: 4, letter: 'D', text: 'La fuerza de rozamiento es de $0\\text{ N}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Analiza las condiciones de equilibrio estático en planos inclinados comparando la fuerza impulsora con la fricción estática máxima.',
    evidence: 'Reconoce que la fuerza de fricción estática se autoajusta al valor de la fuerza aplicada hasta su valor límite.',
    standard: 'Aplico las leyes de la dinámica de Newton al análisis de cuerpos en planos inclinados con fricción.',
    justification: 'Como la componente del peso ($P_x = 50\\text{ N}$) no supera el límite de adherencia estática ($f_{s,\\text{máx}} = 70\\text{ N}$), el bloque no se mueve (permanece en reposo). Por la Primera Ley de Newton, la fricción estática real equilibra exactamente a la fuerza impulsora: $f_s = P_x = 50\\text{ N}$ en sentido opuesto.',
    invalidOptionsReasoning: {
      A: 'El bloque no desliza porque la fuerza impulsora ($50\\text{ N}$) es menor que el umbral estático ($70\\text{ N}$).',
      C: 'No hay fuerzas externas aplicadas hacia arriba que hagan subir el bloque.',
      D: 'Existe rugosidad en el plano que genera fricción de sostén.'
    },
    socraticHints: {
      recordar: '¿El peso que jala el bloque hacia abajo ($50\\text{ N}$) le gana a la resistencia del agarre del piso ($70\\text{ N}$)?',
      comprender: 'Si no lo supera, ¿se mueve el bloque o se queda quieto?',
      aplicar: 'Cuando un objeto está quieto, la fuerza de fricción estática es exactamente igual a la fuerza que intenta empujarlo.',
      analizar: '¿Qué opción afirma que el bloque está en reposo y la fricción es de $50\\text{ N}$?'
    }
  },
  {
    id: 1003,
    grade: 10,
    questionNumber: 3,
    icfesCode: 'CN-10-03-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Gases ideales y ecuación de estado: $P \\cdot V = n \\cdot R \\cdot T$',
    contextText: `Un cilindro rígido e indeformable de volumen fijo $V = 8.2\\text{ Litros}$ contiene $1.0\\text{ mol}$ de gas helio a una temperatura absoluta de $T = 300\\text{ K}$.
Constante universal de los gases: $R = 0.082\\text{ atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K})$.`,
    statement: `De acuerdo con la ecuación de estado de los gases ideales ($P = \\frac{n R T}{V}$), ¿cuál es la presión que ejerce el gas en el interior del cilindro?`,
    options: [
      { number: 1, letter: 'A', text: '$0.33\\text{ atm}$' },
      { number: 2, letter: 'B', text: '$3.0\\text{ atm}$' },
      { number: 3, letter: 'C', text: '$24.6\\text{ atm}$' },
      { number: 4, letter: 'D', text: '$300\\text{ atm}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula variables de estado en sistemas gaseosos ideales utilizando la ecuación general $PV = nRT$.',
    evidence: 'Sustituye y resuelve algebraicamente la presión en atmósferas.',
    standard: 'Aplico la ecuación de estado de los gases ideales para resolver problemas termodinámicos.',
    justification: 'Aplicando la ecuación: $P = \\frac{n \\cdot R \\cdot T}{V} = \\frac{1.0\\text{ mol} \\times 0.082\\text{ atm}\\cdot\\text{L}/(\\text{mol}\\cdot\\text{K}) \\times 300\\text{ K}}{8.2\\text{ L}} = \\frac{24.6}{8.2} = 3.0\\text{ atm}$.',
    invalidOptionsReasoning: {
      A: '$0.33\\text{ atm}$ resulta de dividir $8.2 / 24.6$.',
      C: '$24.6$ es el numerador del cálculo ($nRT$) antes de dividir por el volumen.',
      D: '$300$ es el valor de la temperatura en Kelvin sin operar las constantes.'
    },
    socraticHints: {
      recordar: '¿Cómo se despeja la presión en la ecuación $P \\cdot V = n \\cdot R \\cdot T$?',
      comprender: 'Multiplica el numerador: $1 \\times 0.082 \\times 300 = 24.6$.',
      aplicar: 'Ahora divide $24.6$ entre el volumen ($8.2\\text{ L}$).',
      analizar: '¿Qué opción da exactamente $3.0\\text{ atm}$?'
    }
  },
  {
    id: 1004,
    grade: 10,
    questionNumber: 4,
    icfesCode: 'CN-10-04-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Evolución y especiación alopátrica vs simpátrica',
    contextText: `Durante el levantamiento de la Cordillera de los Andes en Colombia, una población continua de ranas de bosque húmedo quedó dividida geográficamente por la formación de un gran cañón seco e infranqueable. Tras dos millones de años de aislamiento geográfico:
1. Las dos poblaciones acumularon mutaciones independientes y divergieron por presiones de selección distintas.
2. Al poner en contacto individuos de ambas poblaciones en el laboratorio, ya no pueden cruzarse entre sí ni producir descendencia fértil debido a incompatibilidad genética y comportamental (aislamiento reproductivo).`,
    statement: `¿Cómo se denomina este proceso evolutivo de formación de nuevas especies mediado por una barrera geográfica física?`,
    options: [
      { number: 1, letter: 'A', text: 'Especiación simpátrica' },
      { number: 2, letter: 'B', text: 'Especiación alopátrica (o geográfica)' },
      { number: 3, letter: 'C', text: 'Convergencia evolutiva' },
      { number: 4, letter: 'D', text: 'Clonación artificial' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Distingue los mecanismos de especiación biológica e identifica la especiación alopátrica por aislamiento geográfico.',
    evidence: 'Relaciona la fragmentación física del hábitat con la evolución del aislamiento reproductivo.',
    standard: 'Explico los mecanismos genéticos y ecológicos que originan la diversidad de especies (especiación).',
    justification: 'La especiación alopátrica (del griego *allos* = otro, *patris* = patria) ocurre cuando una barrera física extrínseca (montaña, río, cañón) fragmenta una población ancestral impidiendo el flujo génico, permitiendo que la deriva genética y la selección natural originen el aislamiento reproductivo definitivo.',
    invalidOptionsReasoning: {
      A: 'La especiación simpátrica ocurre en el mismo territorio geográfico sin barreras físicas.',
      C: 'La convergencia evolutiva es el desarrollo de rasgos similares en especies no emparentadas.',
      D: 'Es un proceso natural evolutivo de millones de años, no manipulación de laboratorio.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama la especiación que ocurre cuando una barrera geográfica ("otro país/tierra") separa a dos poblaciones?',
      comprender: '¿Qué significa el prefijo "alo-" en alopátrica?',
      aplicar: 'Distingue entre alopátrica (con barrera física) y simpátrica (en el mismo sitio).',
      analizar: '¿Qué opción nombra la Especiación alopátrica?'
    }
  },
  {
    id: 1005,
    grade: 10,
    questionNumber: 5,
    icfesCode: 'CN-10-05-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tiro Parabólico y Cinemática en dos dimensiones',
    contextText: `Un cañón dispara un proyectil desde el suelo con una velocidad inicial $v_0 = 50\\text{ m/s}$ y un ángulo de elevación de $\\theta = 37^\\circ$ ($\sin 37^\\circ = 0.6, \\cos 37^\\circ = 0.8$). La gravedad es $g = 10\\text{ m/s}^2$. Las componentes iniciales de la velocidad son:
- Velocidad horizontal constante: $v_{0x} = v_0 \\cos 37^\\circ = 50 \\times 0.8 = 40\\text{ m/s}$.
- Velocidad vertical inicial: $v_{0y} = v_0 \\sin 37^\\circ = 50 \\times 0.6 = 30\\text{ m/s}$.`,
    statement: `¿Cuál es el valor de la velocidad total y de la aceleración del proyectil cuando alcanza el punto más alto de su trayectoria parabólica?`,
    options: [
      { number: 1, letter: 'A', text: 'Velocidad total = $0\\text{ m/s}$; Aceleración = $0\\text{ m/s}^2$' },
      { number: 2, letter: 'B', text: 'Velocidad total = $40\\text{ m/s}$ (solo horizontal); Aceleración = $10\\text{ m/s}^2$ dirigida verticalmente hacia abajo' },
      { number: 3, letter: 'C', text: 'Velocidad total = $50\\text{ m/s}$; Aceleración = $40\\text{ m/s}^2$' },
      { number: 4, letter: 'D', text: 'Velocidad total = $30\\text{ m/s}$; Aceleración = $0\\text{ m/s}^2$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Analiza las magnitudes cinemáticas en el vértice de una trayectoria parabólica en el vacío.',
    evidence: 'Reconoce que en el punto más alto la componente vertical de la velocidad se anula ($v_y = 0$) pero la horizontal permanece constante ($v_x = v_{0x}$), actuando siempre la aceleración gravitacional.',
    standard: 'Describo el movimiento en dos dimensiones (lanzamiento de proyectiles) como composición de movimientos independientes.',
    justification: 'En el punto más alto del tiro parabólico, la velocidad vertical se anula momentáneamente ($v_y = 0$), por lo que la velocidad neta del cuerpo es exclusivamente su velocidad horizontal constante ($v = v_x = 40\\text{ m/s}$). La única fuerza que actúa es el peso, por lo que la aceleración sigue siendo la gravedad constante ($g = 10\\text{ m/s}^2$ hacia abajo).',
    invalidOptionsReasoning: {
      A: 'La velocidad total no es cero porque el cuerpo sigue avanzando horizontalmente a $40\\text{ m/s}$, y la gravedad nunca se apaga.',
      C: 'La aceleración no depende de la velocidad horizontal.',
      D: 'La componente vertical es la que vale cero en la cúspide, no la horizontal.'
    },
    socraticHints: {
      recordar: '¿Qué componente de la velocidad se hace cero en la cúspide: la horizontal o la vertical?',
      comprender: '¿Sigue avanzando hacia adelante el proyectil en el punto más alto? ¿Qué fuerza sigue tirando de él hacia el suelo?',
      aplicar: 'Combina $v_x = 40\\text{ m/s}$ con la aceleración gravitacional de $10\\text{ m/s}^2$.',
      analizar: '¿Qué opción expresa la velocidad horizontal de $40\\text{ m/s}$ y la aceleración $g$ hacia abajo?'
    }
  },
  {
    id: 1006,
    grade: 10,
    questionNumber: 6,
    icfesCode: 'CN-10-06-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Termodinámica química: Reacciones exotérmicas vs endotérmicas ($\Delta H$)',
    contextText: `Se analizan dos perfiles termodinámicos de reacción:
- Reacción 1 (Combustión del metano): $\\text{CH}_{4(g)} + 2\\text{ O}_{2(g)} \\longrightarrow \\text{CO}_{2(g)} + 2\\text{ H}_2\\text{O}_{(l)} + 890\\text{ kJ}$ ($\Delta H = -890\\text{ kJ/mol}$). La energía de los productos es menor que la de los reactivos y se libera calor al entorno.
- Reacción 2 (Fotosíntesis / Descomposición térmica del $CaCO_3$): $\\text{CaCO}_{3(s)} + 178\\text{ kJ} \\longrightarrow \\text{CaO}_{(s)} + \\text{CO}_{2(g)}$ ($\Delta H = +178\\text{ kJ/mol}$). Requiere absorción continua de calor del entorno.`,
    statement: `¿Cómo se clasifican termoquímicamente las reacciones 1 y 2 según el signo de la entalpía de reacción ($\Delta H$)?`,
    options: [
      { number: 1, letter: 'A', text: 'Reacción 1: Endotérmica; Reacción 2: Exotérmica' },
      { number: 2, letter: 'B', text: 'Reacción 1: Exotérmica ($\Delta H < 0$); Reacción 2: Endotérmica ($\Delta H > 0$)' },
      { number: 3, letter: 'C', text: 'Ambas reacciones son atérmicas sin intercambio calórico' },
      { number: 4, letter: 'D', text: 'Ambas son reacciones nucleares de fusión' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Clasifica las reacciones químicas en endotérmicas y exotérmicas a partir del signo de la variación de entalpía ($\Delta H$).',
    evidence: 'Asocia $\Delta H < 0$ con liberación de calor (exotérmica) y $\Delta H > 0$ con absorción térmica (endotérmica).',
    standard: 'Relaciono los cambios de entalpía con la absorción o liberación de energía en las reacciones químicas.',
    justification: 'En una reacción exotérmica ($\Delta H < 0$), los reactivos liberan energía térmica al entorno al tener enlaces más débiles que los productos. En una reacción endotérmica ($\Delta H > 0$), el sistema absorbe calor del medio para poder romper los enlaces de los reactivos.',
    invalidOptionsReasoning: {
      A: 'Invierte las definiciones de endotérmica y exotérmica.',
      C: 'Hay un flujo neto cuantificado de energía (+178 kJ y -890 kJ).',
      D: 'Son transformaciones químicas moleculares ordinarias, no transmutaciones nucleares.'
    },
    socraticHints: {
      recordar: '¿Qué significa el prefijo "exo-" (hacia afuera) y "endo-" (hacia adentro)?',
      comprender: '¿Cómo se llama la reacción que libera calor y tiene $\\Delta H$ negativo?',
      aplicar: 'Empareja la combustión (libera calor = exotérmica) con la descomposición que absorbe calor (endotérmica).',
      analizar: '¿Qué opción asigna correctamente Exotérmica a 1 y Endotérmica a 2?'
    }
  },
  {
    id: 1007,
    grade: 10,
    questionNumber: 7,
    icfesCode: 'CN-10-07-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Conservación de la Cantidad de Movimiento (Momento lineal) en choques',
    contextText: `En una pista de hielo horizontal sin rozamiento:
- Vagón A de masa $m_A = 2\\text{ kg}$ se desplaza hacia la derecha a una velocidad $v_A = 6\\text{ m/s}$.
- Vagón B de masa $m_B = 4\\text{ kg}$ se encuentra inicialmente en reposo ($v_B = 0$).

Ambos vagones colisionan frontalmente y quedan enganchados mediante un acople de velcro, moviéndose juntos como un solo cuerpo tras el impacto (choque perfectamente inelástico).`,
    statement: `De acuerdo con el Principio de Conservación de la Cantidad de Movimiento ($m_A v_A + m_B v_B = (m_A + m_B) v_f$), ¿cuál es la velocidad conjunta final ($v_f$) de los vagones tras la colisión?`,
    options: [
      { number: 1, letter: 'A', text: '$6\\text{ m/s}$' },
      { number: 2, letter: 'B', text: '$2\\text{ m/s}$ hacia la derecha' },
      { number: 3, letter: 'C', text: '$12\\text{ m/s}$' },
      { number: 4, letter: 'D', text: '$0\\text{ m/s}$ (se detienen por completo)' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica el principio de conservación de la cantidad de movimiento lineal para calcular la velocidad resultante en choques inelásticos.',
    evidence: 'Resuelve algebraicamente $v_f = (m_A v_A) / (m_A + m_B)$.',
    standard: 'Aplico la conservación del momento lineal en el análisis de colisiones mecánicas.',
    justification: 'Cantidad de movimiento inicial: $P_i = (2\\text{ kg})(6\\text{ m/s}) + (4\\text{ kg})(0) = 12\\text{ kg}\\cdot\\text{m/s}$. Como se conserva el momento: $P_f = (m_A + m_B)v_f = (2 + 4)v_f = 6 v_f = 12 \\Rightarrow v_f = \\frac{12}{6} = 2\\text{ m/s}$.',
    invalidOptionsReasoning: {
      A: '$6\\text{ m/s}$ violaría la conservación del momento al triplicarse la masa en movimiento.',
      C: '$12$ es el valor del momento lineal total, no la velocidad.',
      D: 'Solo se detendrían si vinieran con momentos lineales iguales y opuestos en choque inelástico.'
    },
    socraticHints: {
      recordar: '¿Cuál es el momento lineal inicial antes del choque ($2\\text{ kg} \\times 6\\text{ m/s} = 12$)?',
      comprender: '¿Cuál es la masa total combinada cuando se pegan los dos vagones ($2 + 4 = 6\\text{ kg}$)?',
      aplicar: 'Divide el momento total entre la masa combinada: $12 / 6$.',
      analizar: '¿Qué opción tiene la velocidad exacta de $2\\text{ m/s}$ hacia la derecha?'
    }
  },
  {
    id: 1008,
    grade: 10,
    questionNumber: 8,
    icfesCode: 'CN-10-08-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Equilibrio químico y Principio de Le Châtelier',
    contextText: `En la reacción en fase gaseosa para la producción de trióxido de azufre ($SO_3$):
$$2\\text{ SO}_{2(g)} + \\text{O}_{2(g)} \\rightleftharpoons 2\\text{ SO}_{3(g)} + \\text{Calor } (\\Delta H < 0)$$
El sistema se encuentra inicialmente en equilibrio dinámico a $450\\text{ }^\\circ\\text{C}$ dentro de un reactor cerrado de volumen constante.`,
    statement: `Si se inyecta repentinamente una mayor cantidad de gas oxígeno ($\text{O}_2$) al reactor, ¿cómo responderá el sistema según el Principio de Le Châtelier?`,
    options: [
      { number: 1, letter: 'A', text: 'El equilibrio se desplazará hacia la izquierda aumentando los reactivos' },
      { number: 2, letter: 'B', text: 'El equilibrio se desplazará hacia la derecha (hacia los productos), consumiendo parte del $\\text{O}_2$ agregado y aumentando la producción de $\\text{SO}_3$' },
      { number: 3, letter: 'C', text: 'La reacción se detendrá para siempre' },
      { number: 4, letter: 'D', text: 'La constante de equilibrio $K_c$ se convertirá en cero' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Predice el desplazamiento del equilibrio químico ante perturbaciones en la concentración según el principio de Le Châtelier.',
    evidence: 'Explica que el aumento en la concentración de reactivos favorece la formación de productos.',
    standard: 'Explico el equilibrio químico y las perturbaciones descritas por el principio de Le Châtelier.',
    justification: 'El Principio de Le Châtelier postula que cuando se aplica una perturbación a un sistema en equilibrio, este se desplaza en el sentido que contrarreste dicha perturbación. Al aumentar la concentración de un reactivo ($\text{O}_2$), el sistema favorece la reacción directa hacia la derecha consumiendo el exceso y sintetizando más $\text{SO}_3$.',
    invalidOptionsReasoning: {
      A: 'Desplazarse a la izquierda aumentaría aún más el oxígeno agravando la perturbación.',
      C: 'El equilibrio se reajusta dinámicamente, nunca se destruye la reactividad.',
      D: 'La constante $K_c$ solo cambia si se altera la temperatura, no con cambios de concentración.'
    },
    socraticHints: {
      recordar: '¿Hacia dónde empuja la balanza cuando añades más peso en el lado izquierdo de los reactivos?',
      comprender: '¿Cómo compensa el sistema químico el exceso de oxígeno que le acabas de meter?',
      aplicar: 'Asocia el consumo del reactivo con la producción de más compuesto a la derecha ($SO_3$).',
      analizar: '¿Qué opción describe el desplazamiento hacia la derecha y mayor síntesis de $SO_3$?'
    }
  },
  {
    id: 1009,
    grade: 10,
    questionNumber: 9,
    icfesCode: 'CN-10-09-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estructura de la membrana celular: Modelo del Mosaico Fluido y transporte activo',
    contextText: `La membrana plasmática de las células está conformada por una bicapa de fosfolípidos anfipáticos con proteínas integrales, colesterol y carbohidratos periféricos (Modelo de Singer y Nicolson):
- Transporte pasivo (difusión y ósmosis): Ocurre a favor del gradiente de concentración sin gasto de energía celular ($ATP$).
- Transporte activo primario (como la Bomba de Sodio-Potasio $\text{Na}^+/K^+$-ATPasa): Transporta $3\\text{ Na}^+$ hacia el exterior y $2\\text{ K}^+$ hacia el interior de la célula en contra de sus gradientes de concentración electroquímicos.`,
    statement: `¿Por qué la bomba de $\text{Na}^+/K^+$ requiere la hidrólisis continua de moléculas de ATP?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque el sodio y el potasio se mueven a favor de su gradiente natural' },
      { number: 2, letter: 'B', text: 'Porque moviliza los iones en contra de sus gradientes de concentración (de donde hay menos a donde hay más), requiriendo trabajo termodinámico activo' },
      { number: 3, letter: 'C', text: 'Porque la membrana celular está hecha de concreto impermeable' },
      { number: 4, letter: 'D', text: 'Porque el ATP se transforma en lípidos de reserva' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Distingue entre transporte pasivo y activo en la membrana plasmática explicando el papel del ATP en bombas iónicas.',
    evidence: 'Relaciona el transporte en contra de gradiente con el consumo de energía metabólica celular.',
    standard: 'Explico los mecanismos de transporte a través de la membrana celular y su importancia en la homeostasis.',
    justification: 'El movimiento de solutos en contra de un gradiente electroquímico es un proceso termodinámicamente desfavorable ($\Delta G > 0$). La célula acopla esta translocación a la hidrólisis exergónica del ATP ($\text{ATP} \to \text{ADP} + P_i$), induciendo cambios conformacionales en la proteína bomba.',
    invalidOptionsReasoning: {
      A: 'El movimiento a favor de gradiente no requiere ATP (es transporte pasivo).',
      C: 'La membrana es una bicapa lipídica fluida y dinámica.',
      D: 'El ATP actúa como donador de grupo fosfato y energía libre, no como lípido estructural.'
    },
    socraticHints: {
      recordar: '¿Requiere energía empujar una roca cuesta arriba (en contra de la pendiente)?',
      comprender: '¿Por qué la bomba necesita "gastar dinero energético" ($ATP$) para meter y sacar iones?',
      aplicar: 'Conecta el transporte en contra de gradiente con el gasto indispensable de ATP.',
      analizar: '¿Qué opción define el transporte en contra de gradiente de concentración?'
    }
  },
  {
    id: 1010,
    grade: 10,
    questionNumber: 10,
    icfesCode: 'CN-10-10-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Gravitación Universal de Newton y peso en otros planetas',
    contextText: `La aceleración de la gravedad en la superficie de un planeta esférico de masa $M$ y radio $R$ viene dada por:
$$g = G \\cdot \\frac{M}{R^2}$$
Un astronauta tiene una masa corporal invariable de $m = 70\\text{ kg}$. En la Tierra, donde $g_{\\text{Tierra}} \\approx 10\\text{ m/s}^2$, su peso es $P_{\\text{Tierra}} = 700\\text{ N}$. En la Luna, la aceleración gravitacional es de solo $g_{\\text{Luna}} \\approx 1.6\\text{ m/s}^2$.`,
    statement: `¿Cuáles serán la masa y el peso del astronauta al descender sobre la superficie de la Luna?`,
    options: [
      { number: 1, letter: 'A', text: 'Masa = $11.2\\text{ kg}$; Peso = $700\\text{ N}$' },
      { number: 2, letter: 'B', text: 'Masa = $70\\text{ kg}$ (invariable); Peso = $112\\text{ N}$' },
      { number: 3, letter: 'C', text: 'Masa = $0\\text{ kg}$; Peso = $0\\text{ N}$' },
      { number: 4, letter: 'D', text: 'Masa = $70\\text{ kg}$; Peso = $700\\text{ N}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Diferencia conceptual y cuantitativamente la masa (propiedad intrínseca) del peso (fuerza gravitacional variable).',
    evidence: 'Calcula el peso en la Luna ($P = m \\cdot g_{\\text{Luna}}$) manteniendo la masa constante.',
    standard: 'Distingo entre masa y peso aplicando la ley de gravitación universal.',
    justification: 'La masa es la cantidad de materia de un cuerpo y permanece constante en cualquier lugar del universo ($m = 70\\text{ kg}$). El peso es la fuerza con la que el astro lo atrae: $P_{\\text{Luna}} = m \\cdot g_{\\text{Luna}} = 70\\text{ kg} \\times 1.6\\text{ m/s}^2 = 112\\text{ N}$.',
    invalidOptionsReasoning: {
      A: 'La masa no cambia al viajar a la Luna; el astronauta sigue teniendo el mismo cuerpo.',
      C: 'En la Luna sí hay gravedad ($1.6\\text{ m/s}^2$) y el astronauta no se desintegra.',
      D: 'El peso se reduce en la Luna al ser la gravedad lunar seis veces menor que la terrestre.'
    },
    socraticHints: {
      recordar: '¿Cambia la cantidad de átomos y carne de tu cuerpo (masa) cuando viajas a la Luna?',
      comprender: 'Calcula el nuevo peso multiplicando la masa ($70\\text{ kg}$) por la gravedad de la Luna ($1.6\\text{ m/s}^2$).',
      aplicar: 'Calcula: $70 \\times 1.6$.',
      analizar: '¿Qué opción indica que la masa sigue siendo $70\\text{ kg}$ y el peso es $112\\text{ N}$?'
    }
  },
  {
    id: 1011,
    grade: 10,
    questionNumber: 11,
    icfesCode: 'CN-10-11-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Lluvia ácida y sus efectos sobre suelos agrícolas y ecosistemas acuáticos',
    contextText: `Las termoeléctricas que queman carbón y los vehículos pesados liberan a la atmósfera dióxido de azufre ($SO_2$) y óxidos de nitrógeno ($NO_x$). Al reaccionar con el vapor de agua y oxígeno atmosférico, se transforman en ácido sulfúrico ($H_2SO_4$) y ácido nítrico ($HNO_3$), los cuales precipitan con la lluvia con un $\\text{pH} < 4.5$ (lluvia ácida).`,
    statement: `¿Cuál es el impacto ambiental directo de la lluvia ácida sobre los bosques y suelos de cultivo?`,
    options: [
      { number: 1, letter: 'A', text: 'Neutraliza los suelos haciéndolos más fértiles' },
      { number: 2, letter: 'B', text: 'Lixivia y lava nutrientes esenciales (como calcio y magnesio) y libera aluminio tóxico en el suelo, dañando las raíces de los árboles y acidificando lagos' },
      { number: 3, letter: 'C', text: 'Aumenta el oxígeno disuelto en los ríos' },
      { number: 4, letter: 'D', text: 'Convierte el agua de lluvia en combustible diésel' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Explica los mecanismos químicos de formación de la lluvia ácida y evalúa sus repercusiones ecológicas y edáficas.',
    evidence: 'Relaciona la acidificación del suelo con la solubilización de iones de aluminio tóxicos y la pérdida de cationes básicos.',
    standard: 'Evalúo el impacto de la contaminación atmosférica transfronteriza en la degradación de suelos y fuentes de agua.',
    justification: 'La acidez de la lluvia desplaza cationes vitales para las plantas ($Ca^{2+}, Mg^{2+}, K^+$) en el complejo de cambio del suelo lavándolos hacia los acuíferos, y disuelve minerales liberando $Al^{3+}$, el cual es altamente tóxico e inhibe el crecimiento de las raíces y la respiración de los peces.',
    invalidOptionsReasoning: {
      A: 'La lluvia ácida acidifica y degrada los suelos, no los neutraliza ni fertiliza.',
      C: 'La acidificación acuática mata fitoplancton y reduce la biomasa.',
      D: 'Los ácidos inorgánicos no son hidrocarburos combustibles.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a la tierra y a las hojas de los árboles cuando les cae lluvia con ácido sulfúrico?',
      comprender: '¿Qué minerales tóxicos como el aluminio se disuelven en la tierra ácida envenenando las raíces?',
      aplicar: 'Conecta la lluvia ácida con el lavado de nutrientes y la liberación de metales dañinos.',
      analizar: '¿Qué opción explica la lixiviación de calcio y magnesio y la toxicidad del aluminio?'
    }
  },
  {
    id: 1012,
    grade: 10,
    questionNumber: 12,
    icfesCode: 'CN-10-12-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cinética química: Factores que modifican la velocidad de reacción',
    contextText: `En la reacción entre trozos de mármol (carbonato de calcio, $CaCO_3$) y ácido clorhídrico ($HCl$):
$$\\text{CaCO}_{3(s)} + 2\\text{ HCl}_{(aq)} \\longrightarrow \\text{CaCl}_{2(aq)} + \\text{H}_2\\text{O}_{(l)} + \\text{CO}_{2(g)}$$
Se comparan dos experimentos manteniendo la misma temperatura y masa de $CaCO_3$:
- Experimento 1: Se utiliza un bloque compacto sólido de mármol de $10\\text{ g}$. La producción de gas $CO_2$ es lenta y tarda 15 minutos en completarse.
- Experimento 2: Se utilizan $10\\text{ g}$ de mármol pulverizado en polvo muy fino. La reacción ocurre de forma efervescente y vigorosa, completándose en solo 45 segundos.`,
    statement: `¿Por qué la reacción ocurre con una velocidad mucho mayor en el Experimento 2 según la Teoría de las Colisiones?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque el polvo de mármol cambia la fórmula química del compuesto' },
      { number: 2, letter: 'B', text: 'Porque al pulverizar el sólido aumenta drásticamente la superficie de contacto expuesta, incrementando la frecuencia de choques efectivos por segundo entre las moléculas de $HCl$ y el $CaCO_3$' },
      { number: 3, letter: 'C', text: 'Porque el polvo de mármol elimina la energía de activación' },
      { number: 4, letter: 'D', text: 'Porque en el polvo la temperatura se eleva a 500 °C' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica los factores que afectan la velocidad de una reacción química con base en la teoría de colisiones moleculares.',
    evidence: 'Relaciona el aumento del área superficial o grado de división de los reactivos sólidos con el incremento de la velocidad de reacción.',
    standard: 'Explico la velocidad de reacción y los factores que la modifican a partir del modelo de colisiones.',
    justification: 'En reactivos heterogéneos sólido-líquido, la reacción solo ocurre en la interfase. Al pulverizar el sólido, se expone un área superficial exponencialmente mayor, permitiendo que un número mucho más alto de iones $H^+$ colisione simultáneamente con las partículas de carbonato.',
    invalidOptionsReasoning: {
      A: 'La pulverización es un cambio mecánico de tamaño de partícula; la sustancia sigue siendo $CaCO_3$.',
      C: 'La energía de activación es una constante para la reacción no catalizada y no se elimina por moler el reactivo.',
      D: 'El experimento se realizó a la misma temperatura ambiental controlada.'
    },
    socraticHints: {
      recordar: '¿Qué se disuelve más rápido en el café caliente: un terrón duro de azúcar o azúcar granulada fina?',
      comprender: '¿Por qué el ácido puede atacar por todos lados al mismo tiempo cuando el sólido está hecho polvo?',
      aplicar: 'Asocia el área superficial con la mayor cantidad de choques moleculares por segundo.',
      analizar: '¿Qué opción fundamenta el aumento de choques efectivos por mayor área de contacto?'
    }
  },
  {
    id: 1013,
    grade: 10,
    questionNumber: 13,
    icfesCode: 'CN-10-13-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Energía Potencial Elástica y Ley de Hooke ($F = -k \\cdot x$)',
    contextText: `Un resorte helicoidal ideal con constante elástica $k = 400\\text{ N/m}$ está fijado a una pared. Se comprime una distancia de $x = 0.1\\text{ metros}$ ($10\\text{ cm}$) respecto a su longitud natural de equilibrio. La energía potencial elástica almacenada en el resorte deformado viene dada por:
$$E_{pe} = \\frac{1}{2} k x^2$$`,
    statement: `¿Cuánta energía potencial elástica queda almacenada en el resorte comprimido?`,
    options: [
      { number: 1, letter: 'A', text: '$40\\text{ Joules}$' },
      { number: 2, letter: 'B', text: '$2.0\\text{ Joules}$' },
      { number: 3, letter: 'C', text: '$4.0\\text{ Joules}$' },
      { number: 4, letter: 'D', text: '$200\\text{ Joules}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la energía potencial elástica almacenada en un resorte deformado aplicando la Ley de Hooke y la fórmula energética.',
    evidence: 'Resuelve $E_{pe} = \\frac{1}{2} k x^2$ con unidades del SI.',
    standard: 'Calculo la energía potencial elástica y aplico el principio de conservación de la energía mecánica.',
    justification: 'Aplicando la fórmula: $E_{pe} = \\frac{1}{2} (400\\text{ N/m}) (0.1\\text{ m})^2 = 200 \\times 0.01 = 2.0\\text{ Joules}$.',
    invalidOptionsReasoning: {
      A: '$40\\text{ J}$ resulta de multiplicar $k \\cdot x$ ($400 \\times 0.1$, que es la fuerza de restitución en Newtons, no la energía en Joules).',
      C: '$4.0\\text{ J}$ no multiplica por el factor $1/2$.',
      D: '$200\\text{ J}$ olvida elevar la distancia $x$ al cuadrado.'
    },
    socraticHints: {
      recordar: '¿Cuánto es $(0.1)^2$ ($0.01$)?',
      comprender: 'Multiplica la mitad de la constante ($200$) por $0.01$.',
      aplicar: 'Calcula: $200 \\times 0.01$.',
      analizar: '¿Qué opción da como resultado exacto $2.0\\text{ Joules}$?'
    }
  },
  {
    id: 1014,
    grade: 10,
    questionNumber: 14,
    icfesCode: 'CN-10-14-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Indagación: Efecto de la salinidad en la germinación de semillas de fríjol',
    contextText: `Unos estudiantes de grado 10° evalúan el porcentaje de germinación de 100 semillas de fríjol sometidas a 5 soluciones de diferente concentración salina ($NaCl$) durante 7 días:
- Concentración 0.0% (Agua destilada control): 98% germinaron.
- Concentración 0.5% de NaCl: 85% germinaron.
- Concentración 1.0% de NaCl: 50% germinaron.
- Concentración 2.0% de NaCl: 12% germinaron.
- Concentración 4.0% de NaCl: 0% germinaron.`,
    statement: `¿Cuál es la hipótesis que queda plenamente confirmada por los resultados experimentales obtenidos?`,
    options: [
      { number: 1, letter: 'A', text: 'El agua salada acelera y mejora el crecimiento de las semillas' },
      { number: 2, letter: 'B', text: 'A mayor concentración de sal ($NaCl$) en el agua de riego, disminuye progresivamente la tasa de germinación debido al estrés osmótico que impide la imbibición hídrica' },
      { number: 3, letter: 'C', text: 'La sal no tiene ningún efecto en el desarrollo vegetal' },
      { number: 4, letter: 'D', text: 'Las semillas germinan mejor al 4% de salinidad' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Contrasta hipótesis experimentales con tablas de resultados cuantitativos deduciendo relaciones causa-efecto.',
    evidence: 'Concluye que el incremento de la salinidad ejerce un efecto inhibitorio dosis-dependiente en la germinación.',
    standard: 'Interpreto datos experimentales y confirmo o refuto hipótesis científicas.',
    justification: 'Los datos demuestran una relación inversamente proporcional estricta: al aumentar la salinidad de 0% a 4%, la germinación cae de 98% a 0%. La alta presión osmótica del medio salino impide que la semilla absorba el agua necesaria (imbibición) para activar sus enzimas metabólicas embrionarias.',
    invalidOptionsReasoning: {
      A: 'La salinidad redujo drásticamente la germinación, nunca la mejoró.',
      C: 'La germinación cayó de 98% a 0%, mostrando un impacto biológico severo.',
      D: 'Al 4% no germinó ninguna semilla (0%).'
    },
    socraticHints: {
      recordar: '¿Qué le pasó al porcentaje de semillas nacidas cuando subió la sal (98% → 85% → 50% → 12% → 0%)?',
      comprender: '¿Cómo afecta la sal a la capacidad de la semilla para chupar agua y nacer?',
      aplicar: 'Relaciona la mayor salinidad con el estrés osmótico y la menor germinación.',
      analizar: '¿Qué opción formula la hipótesis validada con rigor científico?'
    }
  },
  {
    id: 1015,
    grade: 10,
    questionNumber: 15,
    icfesCode: 'CN-10-15-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Reacciones Redox: Estados de oxidación y agentes oxidante y reductor',
    contextText: `En la reacción de oxidación-reducción entre el zinc metálico y los iones cobre en solución:
$$\\text{Zn}^0_{(s)} + \\text{Cu}^{2+}_{(aq)} \\longrightarrow \\text{Zn}^{2+}_{(aq)} + \\text{Cu}^0_{(s)}$$
Se observa que el zinc pasa de estado de oxidación $0$ a $+2$, mientras que el cobre pasa de $+2$ a $0$.`,
    statement: `¿Qué especie química se oxida (actuando como agente reductor) y cuál se reduce (actuando como agente oxidante)?`,
    options: [
      { number: 1, letter: 'A', text: 'El $\\text{Cu}^{2+}$ se oxida y el $\\text{Zn}^0$ se reduce' },
      { number: 2, letter: 'B', text: 'El $\\text{Zn}^0$ se oxida (pierde 2 electrones) actuando como agente reductor, y el $\\text{Cu}^{2+}$ se reduce (gana 2 electrones) actuando como agente oxidante' },
      { number: 3, letter: 'C', text: 'Ninguna especie intercambia electrones' },
      { number: 4, letter: 'D', text: 'Ambas especies se oxidan simultáneamente' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Identifica los procesos de oxidación y reducción asignando estados de oxidación e identificando los agentes redox.',
    evidence: 'Aplica los conceptos: Oxidación = Pérdida de electrones / Reductor; Reducción = Ganancia de electrones / Oxidante.',
    standard: 'Identifico reacciones de óxido-reducción y determino el flujo de electrones en celdas electroquímicas.',
    justification: 'El zinc metálico pierde 2 electrones ($\text{Zn}^0 \to \text{Zn}^{2+} + 2e^-$), por lo que se oxida y actúa como agente reductor. El ion cobre gana esos 2 electrones ($\text{Cu}^{2+} + 2e^- \to \text{Cu}^0$), por lo que se reduce y actúa como agente oxidante.',
    invalidOptionsReasoning: {
      A: 'Invierte las definiciones de oxidación y reducción.',
      C: 'Hay una transferencia neta directa de 2 electrones entre las especies metálicas.',
      D: 'Por la conservación de la carga, no puede haber oxidación sin una reducción acoplada simultánea.'
    },
    socraticHints: {
      recordar: '¿Oxidarse significa perder o ganar electrones (aumento del número de oxidación)?',
      comprender: '¿Quién pasó de 0 a +2 (perdió electrones) y quién pasó de +2 a 0 (ganó electrones)?',
      aplicar: 'La especie que se oxida es el agente reductor; la especie que se reduce es el agente oxidante.',
      analizar: '¿Qué opción define al zinc como oxidado/reductor y al cobre como reducido/oxidante?'
    }
  },
  {
    id: 1016,
    grade: 10,
    questionNumber: 16,
    icfesCode: 'CN-10-16-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Movimiento Armónico Simple (MAS): Periodo de un péndulo simple',
    contextText: `El periodo de oscilación ($T$) de un péndulo simple para pequeñas amplitudes angulares depende exclusivamente de la longitud del hilo ($L$) y de la aceleración de la gravedad ($g$):
$$T = 2\\pi \\sqrt{\\frac{L}{g}}$$
Se tienen dos péndulos idénticos con hilos de longitud $L_1 = 1.0\\text{ m}$ y $L_2 = 4.0\\text{ m}$ en el laboratorio de física del Simón Bolívar de Ibagué.`,
    statement: `¿Cómo es el periodo de oscilación del segundo péndulo ($T_2$) en comparación con el periodo del primer péndulo ($T_1$)?`,
    options: [
      { number: 1, letter: 'A', text: 'El periodo $T_2$ es cuatro veces mayor ($4 T_1$)' },
      { number: 2, letter: 'B', text: 'El periodo $T_2$ es el doble ($2 T_1$), porque el periodo depende de la raíz cuadrada de la longitud ($\\sqrt{4} = 2$)' },
      { number: 3, letter: 'C', text: 'Ambos péndulos tardan exactamente el mismo tiempo en oscilar' },
      { number: 4, letter: 'D', text: 'El segundo péndulo oscila más rápido con la mitad del periodo' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica la ecuación del péndulo simple para predecir variaciones en el periodo de oscilación ante cambios de longitud.',
    evidence: 'Reconoce que al cuadruplicar la longitud ($4L$), el periodo se duplica por efecto de la raíz cuadrada ($\sqrt{4} = 2$).',
    standard: 'Describo el movimiento armónico simple en péndulos y sistemas masa-resorte.',
    justification: 'Sustituyendo $L_2 = 4 L_1$ en la ecuación: $T_2 = 2\\pi \\sqrt{\\frac{4 L_1}{g}} = \\sqrt{4} \\left(2\\pi \\sqrt{\\frac{L_1}{g}}\\right) = 2 T_1$. El periodo se duplica al cuadruplicar la longitud de la cuerda.',
    invalidOptionsReasoning: {
      A: 'Sería cuatro veces mayor solo si el periodo fuera lineal con la longitud, pero está dentro de una raíz cuadrada.',
      C: 'La longitud influye directamente en el tiempo de oscilación.',
      D: 'Un péndulo más largo es más lento y tiene un periodo mayor, no menor.'
    },
    socraticHints: {
      recordar: '¿Dónde está la longitud $L$ en la fórmula del péndulo: libre o dentro de una raíz cuadrada?',
      comprender: '¿Cuánto es la raíz cuadrada de 4 ($\sqrt{4}$)?',
      aplicar: 'Si multiplicas la longitud por 4, el periodo resultante se multiplica por $\sqrt{4} = 2$.',
      analizar: '¿Qué opción afirma que el periodo $T_2$ es el doble ($2 T_1$)?'
    }
  },
  {
    id: 1017,
    grade: 10,
    questionNumber: 17,
    icfesCode: 'CN-10-17-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Inmunología: Respuesta inmunitaria primaria vs secundaria (Memoria inmunológica)',
    contextText: `Cuando una persona recibe una vacuna que contiene un antígeno viral inactivado:
1. Respuesta primaria: Los linfocitos B y T reconocen el antígeno, tardan varios días en activarse y producen una cantidad moderada de anticuerpos IgM e IgG, generando linfocitos de memoria de larga duración.
2. Respuesta secundaria: Meses después, si el patógeno real ingresa al cuerpo, las células de memoria lo reconocen de inmediato, produciendo en pocas horas una concentración masiva de anticuerpos IgG de alta afinidad que neutralizan el virus antes de que cause la enfermedad.`,
    statement: `¿Cuál es el principio biológico por el cual la vacunación previene enfermedades infecciosas graves?`,
    options: [
      { number: 1, letter: 'A', text: 'Destruye todos los glóbulos blancos del cuerpo' },
      { number: 2, letter: 'B', text: 'Induce la formación de memoria inmunológica clonal específica que permite una respuesta secundaria ultrarrápida, potente y eficaz ante una infección real futura' },
      { number: 3, letter: 'C', text: 'Transforma la sangre en alcohol antiséptico' },
      { number: 4, letter: 'D', text: 'Evita que el cuerpo respire' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica los mecanismos de memoria inmunológica y la base biológica de la inmunización activa por vacunas.',
    evidence: 'Distingue entre respuesta inmune primaria lenta y respuesta secundaria rápida mediada por células de memoria.',
    standard: 'Explico el funcionamiento del sistema inmunitario y la importancia de la vacunación en la salud pública.',
    justification: 'Las vacunas simulan una primoinfección inocua que entrena al sistema inmune adaptativo, generando un reservorio de linfocitos B y T de memoria específicos que desencadenan una respuesta secundaria inmediata y protectora ante el patógeno vivo.',
    invalidOptionsReasoning: {
      A: 'Las vacunas estimulan y expanden los linfocitos, no los destruyen.',
      C: 'La inmunidad es humoral y celular, no una alteración de la química sanguínea a solventes.',
      D: 'No interfiere con el sistema respiratorio.'
    },
    socraticHints: {
      recordar: '¿Cómo "recuerda" el cuerpo a un virus después de haber sido vacunado?',
      comprender: '¿Qué hacen los linfocitos de memoria cuando el virus de verdad intenta entrar meses después?',
      aplicar: 'Conecta las vacunas con la memoria inmunológica y la respuesta secundaria rápida.',
      analizar: '¿Qué opción describe la creación de memoria inmunológica específica?'
    }
  },
  {
    id: 1018,
    grade: 10,
    questionNumber: 18,
    icfesCode: 'CN-10-18-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Transición energética y Huella de carbono en la matriz eléctrica colombiana',
    contextText: `La matriz de generación eléctrica en Colombia depende en un 70% de fuentes hidroeléctricas y un 28% de termoeléctricas de gas y carbón. Durante los fenómenos climáticos severos de "El Niño", las sequías prolongadas reducen el nivel de los embalses, obligando a encender las plantas térmicas que emiten millones de toneladas de $CO_2$ y encarecen el costo del kilovatio-hora.`,
    statement: `¿Qué estrategia de diversificación tecnológica permite aumentar la resiliencia del sistema eléctrico nacional reduciendo al mismo tiempo las emisiones de gases de efecto invernadero?`,
    options: [
      { number: 1, letter: 'A', text: 'Construir únicamente más plantas termoeléctricas a base de diésel pesado' },
      { number: 2, letter: 'B', text: 'Integrar a la red parques solares fotovoltaicos y eólicos en regiones con alta radiación y viento (como La Guajira y el Tolima), complementando la hidroelectricidad en épocas secas' },
      { number: 3, letter: 'C', text: 'Cortar el fluido eléctrico a todos los hospitales y colegios de forma permanente' },
      { number: 4, letter: 'D', text: 'Prohibir el uso de la energía solar' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Propone soluciones tecnológicas sostenibles basadas en Fuentes No Convencionales de Energía Renovable (FNCER).',
    evidence: 'Justifica la complementariedad entre energía solar/eólica e hidroeléctrica en épocas de estiaje.',
    standard: 'Evalúo alternativas energéticas sostenibles y su impacto en la reducción de la huella de carbono.',
    justification: 'La radiación solar y los vientos son máximos precisamente durante las épocas secas del fenómeno de El Niño. Integrar energía solar fotovoltaica y eólica proporciona una complementariedad estacional perfecta con los embalses hidroeléctricos, evitando el despacho térmico fósil contaminante.',
    invalidOptionsReasoning: {
      A: 'Aumentaría drásticamente las emisiones contaminantes y los costos de generación.',
      C: 'Vulneraría los derechos fundamentales y la operatividad social del país.',
      D: 'La energía solar es una de las soluciones clave de descarbonización.'
    },
    socraticHints: {
      recordar: '¿Qué recurso abunda más durante una sequía o verano intenso (mucho sol y viento)?',
      comprender: '¿Cómo pueden los paneles solares y molinos de viento generar luz limpia cuando los ríos tienen poca agua?',
      aplicar: 'Conecta la transición energética con las fuentes renovables no convencionales (solar y eólica).',
      analizar: '¿Qué opción propone la integración de energía solar fotovoltaica y eólica complementaria?'
    }
  },
  {
    id: 1019,
    grade: 10,
    questionNumber: 19,
    icfesCode: 'CN-10-19-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Química Orgánica: Isomería estructural de cadena y posición',
    contextText: `Los isómeros son compuestos orgánicos que poseen la misma fórmula molecular condensada (misma cantidad y tipo de átomos) pero diferente estructura o conectividad espacial, lo que les confiere diferentes propiedades físicas (como puntos de ebullición y densidades):
- Compuesto A ($n$-Butano): $\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3$ (Cadena lineal continua, punto de ebullición = $-0.5\\text{ }^\\circ\\text{C}$).
- Compuesto B (Isobutilano o 2-metilpropano): $\\text{CH}_3-\\text{CH}(\\text{CH}_3)-\\text{CH}_3$ (Cadena ramificada, punto de ebullición = $-11.7\\text{ }^\\circ\\text{C}$).`,
    statement: `¿Cuál es la fórmula molecular compartida por ambos compuestos y qué tipo de isomería presentan entre sí?`,
    options: [
      { number: 1, letter: 'A', text: 'Fórmula: $\\text{C}_4\\text{H}_8$; Isomería geométrica cis-trans' },
      { number: 2, letter: 'B', text: 'Fórmula: $\\text{C}_4\\text{H}_{10}$; Isomería estructural de cadena (o esqueleto carbonado)' },
      { number: 3, letter: 'C', text: 'Fórmula: $\\text{C}_3\\text{H}_8$; Isomería óptica' },
      { number: 4, letter: 'D', text: 'Fórmula: $\\text{C}_5\\text{H}_{12}$; Isomería de función' },
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Identifica y clasifica tipos de isomería estructural en hidrocarburos alifáticos saturados.',
    evidence: 'Determina la fórmula molecular de alcanos ($C_n H_{2n+2}$) y reconoce la isomería de cadena lineal vs ramificada.',
    standard: 'Reconozco los grupos funcionales y tipos de isomería en química orgánica.',
    justification: 'Ambos alcanos tienen 4 átomos de carbono y 10 átomos de hidrógeno, cumpliendo la fórmula general de los alcanos: $\\text{C}_n\\text{H}_{2n+2} = \\text{C}_4\\text{H}_{10}$. Al diferir en la disposición del esqueleto de carbono (lineal vs ramificado), son isómeros estructurales de cadena.',
    invalidOptionsReasoning: {
      A: '$\\text{C}_4\\text{H}_8$ corresponde a un alqueno o cicloalcano; además los alcanos saturados no presentan isomería geométrica cis-trans.',
      C: 'Tienen 4 carbonos, no 3, y carecen de carbonos quirales asimétricos.',
      D: '$\\text{C}_5\\text{H}_{12}$ correspondería al pentano (5 carbonos).'
    },
    socraticHints: {
      recordar: 'Cuenta los átomos de Carbono y de Hidrógeno en las fórmulas del $n$-butano y el isobutano.',
      comprender: '¿Cuántos carbonos ($4$) e hidrógenos ($10$) tienen en total ambos compuestos?',
      aplicar: 'Como uno es una tira recta y el otro tiene una rama, ¿qué tipo de isomería de esqueleto o cadena es?',
      analizar: '¿Qué opción indica la fórmula $\\text{C}_4\\text{H}_{10}$ e Isomería estructural de cadena?'
    }
  },
  {
    id: 1020,
    grade: 10,
    questionNumber: 20,
    icfesCode: 'CN-10-20-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Bioenergética celular: Ciclo de Krebs y Fosforilación oxidativa mitocondrial',
    contextText: `En las células eucariotas aerobias, la degradación completa de la glucosa culmina en la mitocondria:
1. Matriz mitocondrial: El piruvato se convierte en Acetil-CoA e ingresa al Ciclo de Krebs, produciendo $CO_2$, $ATP$, $NADH$ y $FADH_2$.
2. Membrana mitocondrial interna: Los electrones de alta energía transportados por el $NADH$ y $FADH_2$ pasan por la cadena respiratoria bombeando protones ($H^+$) hacia el espacio intermembrana.
3. El gradiente electroquímico de protones impulsa a la enzima $ATP$ sintasa (quimiósmosis) para sintetizar la mayor parte del $ATP$ celular, siendo el oxígeno ($O_2$) el aceptor final de electrones para formar agua ($H_2O$).`,
    statement: `Si un veneno celular como el cianuro bloquea irreversiblemente el complejo IV (citocromo c oxidasa) de la cadena de transporte de electrones impidiendo la transferencia al oxígeno, ¿cuál es la consecuencia letal inmediata para la célula?`,
    options: [
      { number: 1, letter: 'A', text: 'Aumento masivo en la síntesis de glucosa' },
      { number: 2, letter: 'B', text: 'Se colapsa el bombeo de protones y se detiene la producción mitocondrial de ATP por fosforilación oxidativa, causando la muerte celular por asfixia bioquímica' },
      { number: 3, letter: 'C', text: 'La célula se transforma en una célula vegetal fotosintética' },
      { number: 4, letter: 'D', text: 'Se produce oxígeno puro en la mitocondria' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el mecanismo de acoplamiento quimiosmótico en la fosforilación oxidativa mitocondrial y las consecuencias de inhibidores respiratorios.',
    evidence: 'Relaciona la inhibición de la cadena respiratoria con el cese de la síntesis de ATP y la muerte celular.',
    standard: 'Explico la respiración celular mitocondrial y los factores que alteran la bioenergética celular.',
    justification: 'Al bloquearse la cadena de transporte de electrones por el cianuro, se anula el gradiente electroquímico de protones transmembrana y la $ATP$ sintasa no puede operar. Las células se quedan sin suministro de $ATP$ para sus funciones vitales básicas muriendo por asfixia celular.',
    invalidOptionsReasoning: {
      A: 'La síntesis de glucosa requiere aporte masivo de ATP y enzimas de gluconeogénesis.',
      C: 'Las células animales no adquieren genes de cloroplastos por envenenamiento.',
      D: 'El oxígeno no se produce; al contrario, no puede ser utilizado como aceptor de electrones.'
    },
    socraticHints: {
      recordar: '¿Cuál es la función del oxígeno al final de la cadena respiratoria en la mitocondria?',
      comprender: 'Si el cianuro traba la máquina que fabrica el ATP en la mitocondria, ¿qué le pasa a la energía de la célula?',
      aplicar: 'Asocia el bloqueo de la cadena respiratoria con el cese de ATP y la asfixia bioquímica letal.',
      analizar: '¿Qué opción describe la detención de la síntesis mitocondrial de ATP y muerte celular?'
    }
  }
];
