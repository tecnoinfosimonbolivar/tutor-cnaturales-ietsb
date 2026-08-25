// Banco Oficial ICFES Saber 11° - Grado 11° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico - Química & Física, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_11: Question[] = [
  {
    id: 1101,
    grade: 11,
    questionNumber: 1,
    icfesCode: 'CN-11-01-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cinética química: Ley de velocidad y orden de reacción experimental',
    contextText: `Para la reacción irreversible en fase gaseosa:
$$2\\text{ NO}_{(g)} + \\text{O}_{2(g)} \\longrightarrow 2\\text{ NO}_{2(g)}$$
Se miden las velocidades iniciales ($v_0$) en el laboratorio a temperatura constante variando las concentraciones iniciales:
- Exp. 1: $[\\text{NO}] = 0.01\\text{ M}, [\\text{O}_2] = 0.01\\text{ M} \\longrightarrow v_0 = 0.005\\text{ M/s}$
- Exp. 2: $[\\text{NO}] = 0.02\\text{ M}, [\\text{O}_2] = 0.01\\text{ M} \\longrightarrow v_0 = 0.020\\text{ M/s}$ (al duplicar $[\\text{NO}]$, la velocidad se cuadruplica)
- Exp. 3: $[\\text{NO}] = 0.01\\text{ M}, [\\text{O}_2] = 0.02\\text{ M} \\longrightarrow v_0 = 0.010\\text{ M/s}$ (al duplicar $[\\text{O}_2]$, la velocidad se duplica)`,
    statement: `¿Cuál es la ley diferencial de velocidad y el orden global de esta reacción química?`,
    options: [
      { number: 1, letter: 'A', text: '$v = k [\\text{NO}] [\\text{O}_2]$, con orden global 2' },
      { number: 2, letter: 'B', text: '$v = k [\\text{NO}]^2 [\\text{O}_2]$, con orden global 3 ($2 + 1 = 3$)' },
      { number: 3, letter: 'C', text: '$v = k [\\text{NO}_2]^2$, con orden global 2' },
      { number: 4, letter: 'D', text: '$v = k [\\text{NO}] [\\text{O}_2]^2$, con orden global 3' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Determina experimentalmente la ecuación de velocidad y el orden parcial y total de una reacción química a partir de datos cinéticos.',
    evidence: 'Calcula los órdenes de reacción mediante el método de velocidades iniciales.',
    standard: 'Determino leyes de velocidad y órdenes de reacción a partir de datos experimentales cinéticos.',
    justification: 'Al comparar Exp. 1 y Exp. 2, manteniendo $[\text{O}_2]$ constante: $\\frac{v_2}{v_1} = \\frac{0.020}{0.005} = 4 = \\left(\\frac{0.02}{0.01}\\right)^m = 2^m \\Rightarrow m = 2$ (orden 2 respecto a NO). Comparando Exp. 1 y Exp. 3, manteniendo $[\\text{NO}]$ constante: $\\frac{v_3}{v_1} = \\frac{0.010}{0.005} = 2 = \\left(\\frac{0.02}{0.01}\\right)^n = 2^n \\Rightarrow n = 1$ (orden 1 respecto a $\\text{O}_2$). Por tanto, $v = k [\\text{NO}]^2 [\\text{O}_2]$ y el orden total es $2 + 1 = 3$.',
    invalidOptionsReasoning: {
      A: 'Ignora que al duplicar NO la velocidad se multiplica por 4 ($2^2$), por lo que NO debe estar al cuadrado.',
      C: 'La ley de velocidad se expresa en términos de reactivos, no de productos.',
      D: 'Asigna incorrectamente el orden 2 al oxígeno y el orden 1 al NO.'
    },
    socraticHints: {
      recordar: '¿Qué exponente da 4 cuando elevas 2 a ese número ($2^m = 4$)?',
      comprender: '¿Qué exponente da 2 cuando elevas 2 a ese número ($2^n = 2$)?',
      aplicar: 'Une los exponentes en la ley de velocidad: $[\text{NO}]^2 [\text{O}_2]^1$.',
      analizar: '¿Qué opción expresa la ecuación $v = k [\text{NO}]^2 [\text{O}_2]$ y orden global 3?'
    }
  },
  {
    id: 1102,
    grade: 11,
    questionNumber: 2,
    icfesCode: 'CN-11-02-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Electromagnetismo: Ley de Faraday-Lenz e inducción electromagnética',
    contextText: `Una espira circular de alambre de cobre conductor se encuentra fija en una mesa. Se acerca verticalmente el polo norte ($N$) de un imán permanente hacia el centro de la espira con rapidez constante:
- El flujo magnético ($\Phi_B$) a través del área de la espira aumenta en el tiempo.
- De acuerdo con la Ley de Faraday, este cambio en el flujo induce una fuerza electromotriz (FEM) y una corriente eléctrica en la espira.
- Según la Ley de Lenz, la corriente inducida circula en un sentido tal que el campo magnético inducido generado se opone al aumento del flujo magnético entrante (creando un polo norte inducido para repeler al imán que se acerca).`,
    statement: `¿Cuál es el principio físico fundamental por el cual operan los generadores eléctricos y alternadores modernos en las centrales hidroeléctricas?`,
    options: [
      { number: 1, letter: 'A', text: 'La creación de cargas eléctricas a partir de la nada' },
      { number: 2, letter: 'B', text: 'La inducción electromagnética descubierta por Faraday: la variación en el tiempo del flujo magnético a través de un circuito cerrado induce una corriente eléctrica' },
      { number: 3, letter: 'C', text: 'La dilatación térmica de los metales' },
      { number: 4, letter: 'D', text: 'La evaporación del agua' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica los fenómenos de inducción electromagnética aplicando las leyes de Faraday y Lenz.',
    evidence: 'Reconoce la variación temporal del flujo magnético como la causa generadora de corriente eléctrica inducida.',
    standard: 'Explico los principios del electromagnetismo y sus aplicaciones tecnológicas en generadores y motores.',
    justification: 'La Ley de Faraday ($\mathcal{E} = -\\frac{d\\Phi_B}{dt}$) establece que toda variación temporal del flujo magnético concatenado por un conductor cerrado produce una fuerza electromotriz inducida, transformando energía mecánica rotacional en energía eléctrica aprovechable.',
    invalidOptionsReasoning: {
      A: 'La carga eléctrica se conserva de acuerdo con las leyes fundamentales de la física.',
      C: 'La dilatación térmica es un efecto volumétrico por calor, no electromagnético.',
      D: 'La evaporación es un cambio de fase termodinámico.'
    },
    socraticHints: {
      recordar: '¿Qué físico descubrió que mover un imán dentro de una bobina de cobre produce electricidad?',
      comprender: '¿Cómo se llama el fenómeno de crear corriente eléctrica mediante imanes en movimiento?',
      aplicar: 'Asocia las turbinas de las represas con la inducción electromagnética de Faraday.',
      analizar: '¿Qué opción define con precisión la inducción electromagnética por variación de flujo magnético?'
    }
  },
  {
    id: 1103,
    grade: 11,
    questionNumber: 3,
    icfesCode: 'CN-11-03-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Química Orgánica: Hidrocarburos aromáticos, Alcoholes y Ácidos carboxílicos',
    contextText: `Se analizan tres compuestos orgánicos de gran importancia farmacéutica y biológica:
1. Compuesto 1: Presenta un anillo hexagonal de seis carbonos con enlaces dobles conjugados deslocalizados (anillo de benceno con resonancia electrónica).
2. Compuesto 2: Presenta un grupo hidroxilo ($-\\text{OH}$) unido covalentemente a un carbono saturado.
3. Compuesto 3: Presenta un grupo carboxilo ($-\\text{COOH}$, con un carbonilo $C=O$ y un hidroxilo $-OH$ en el mismo carbono terminal).`,
    statement: `¿Cuáles son las familias o grupos funcionales correspondientes a los compuestos 1, 2 y 3?`,
    options: [
      { number: 1, letter: 'A', text: '1: Alcano; 2: Éter; 3: Cetona' },
      { number: 2, letter: 'B', text: '1: Hidrocarburo aromático; 2: Alcohol; 3: Ácido carboxílico' },
      { number: 3, letter: 'C', text: '1: Alqueno; 2: Aldehído; 3: Éster' },
      { number: 4, letter: 'D', text: '1: Amina; 2: Amida; 3: Alquino' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Identifica y clasifica grupos funcionales orgánicos (aromáticos, alcoholes, ácidos carboxílicos) según sus fórmulas estructurales.',
    evidence: 'Distingue anillos bencénicos, grupos $-OH$ y grupos $-COOH$.',
    standard: 'Identifico los principales grupos funcionales en moléculas orgánicas y biomoléculas.',
    justification: 'El anillo de benceno define a los hidrocarburos aromáticos (1). El grupo funcional hidroxilo ($-OH$) caracteriza a los alcoholes (2). El grupo funcional carboxilo ($-COOH$) caracteriza a los ácidos carboxílicos (3).',
    invalidOptionsReasoning: {
      A: 'Los alcanos no tienen anillos conjugados con resonancia; los éteres tienen enlace $R-O-R\'$.',
      C: 'Los ésteres tienen grupo $-COO-R\'$ con sustituyente alquilo, no hidrógeno ácido terminal.',
      D: 'Las aminas y amidas contienen nitrógeno ($N$), el cual no está presente en estas descripciones.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama la familia del benceno con anillo aromático?',
      comprender: '¿Cómo se llama el grupo que tiene $-OH$ (como el etanol) y el que tiene $-COOH$ (como el vinagre o ácido acético)?',
      aplicar: 'Empareja: 1 = Aromático, 2 = Alcohol, 3 = Ácido carboxílico.',
      analizar: '¿Qué opción contiene la terna exacta?'
    }
  },
  {
    id: 1104,
    grade: 11,
    questionNumber: 4,
    icfesCode: 'CN-11-04-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Genética de poblaciones: Ley de Hardy-Weinberg y equilibrio génico',
    contextText: `En una población hipotética de aves en equilibrio de Hardy-Weinberg (sin mutaciones, sin selección natural, sin migración y con apareamiento aleatorio panmíctico), el color del plumaje depende de un gen con dos alelos:
- Alelo dominante ($A$): plumaje negro.
- Alelo recesivo ($a$): plumaje blanco.
La ecuación de Hardy-Weinberg es $p^2 + 2pq + q^2 = 1$, donde $p + q = 1$.
En la población, la frecuencia del fenotipo recesivo (aves blancas, genotipo $aa$) es $q^2 = 0.16$ (16%).`,
    statement: `¿Cuáles son respectivamente la frecuencia del alelo recesivo ($q$), la frecuencia del alelo dominante ($p$) y el porcentaje de individuos heterocigotos ($2pq$) en la población?`,
    options: [
      { number: 1, letter: 'A', text: '$q = 0.16; p = 0.84; 2pq = 26.8\\%$' },
      { number: 2, letter: 'B', text: '$q = 0.40; p = 0.60; 2pq = 0.48$ (48% de individuos heterocigotos $Aa$)' },
      { number: 3, letter: 'C', text: '$q = 0.50; p = 0.50; 2pq = 50\\%$' },
      { number: 4, letter: 'D', text: '$q = 0.04; p = 0.96; 2pq = 7.6\\%$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Calcula frecuencias alélicas y genotípicas en poblaciones biológicas utilizando las ecuaciones de equilibrio de Hardy-Weinberg.',
    evidence: 'Despeja $q = \\sqrt{q^2}$, calcula $p = 1 - q$ y obtiene la frecuencia heterocigota $2pq$.',
    standard: 'Aplico los modelos de genética de poblaciones para analizar la microevolución y el equilibrio de Hardy-Weinberg.',
    justification: 'Si $q^2 = 0.16$, entonces $q = \\sqrt{0.16} = 0.40$. Como $p + q = 1$, la frecuencia del alelo dominante es $p = 1 - 0.40 = 0.60$. La frecuencia de heterocigotos ($Aa$) es $2pq = 2 \\times (0.60) \\times (0.40) = 0.48$, es decir, el $48\\%$ de la población.',
    invalidOptionsReasoning: {
      A: '0.16 es $q^2$ (frecuencia genotípica), no $q$ (frecuencia alélica).',
      C: 'Ignora el cálculo de la raíz cuadrada de 0.16.',
      D: '0.04 es el resultado de elevar 0.16 al cuadrado en vez de extraer su raíz.'
    },
    socraticHints: {
      recordar: '¿Cómo obtienes la frecuencia $q$ sacando la raíz cuadrada de $q^2 = 0.16$?',
      comprender: 'Si $q = 0.4$, ¿cuánto le falta para llegar a 1 ($p = 1 - 0.4 = 0.6$)?',
      aplicar: 'Calcula $2 \\cdot p \\cdot q = 2 \\times 0.6 \\times 0.4$.',
      analizar: '¿Qué opción tiene los valores $q = 0.40, p = 0.60, 2pq = 48\\%$?'
    }
  },
  {
    id: 1105,
    grade: 11,
    questionNumber: 5,
    icfesCode: 'CN-11-05-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Óptica Geométrica: Ley de Snell de la refracción de la luz',
    contextText: `Un haz de luz láser monocromática viaja por el aire (índice de refracción $n_1 = 1.0$) e incide sobre la superficie plana de un bloque de vidrio transparente con un índice de refracción mayor ($n_2 = 1.5$) con un ángulo de incidencia $\\theta_1 = 45^\\circ$.
De acuerdo con la Ley de Snell:
$$n_1 \\cdot \\sin(\\theta_1) = n_2 \\cdot \\sin(\\theta_2)$$`,
    statement: `¿Qué le sucede a la velocidad de la luz y a la dirección del rayo refractado ($\theta_2$) al penetrar en el vidrio?`,
    options: [
      { number: 1, letter: 'A', text: 'La velocidad aumenta y el rayo se aleja de la recta normal' },
      { number: 2, letter: 'B', text: 'La velocidad de la luz disminuye en el vidrio ($v = c/n$) y el rayo se desvía acercándose hacia la recta normal ($\theta_2 < \theta_1$)' },
      { number: 3, letter: 'C', text: 'La velocidad de la luz se hace cero' },
      { number: 4, letter: 'D', text: 'El rayo no sufre ningún cambio de dirección ni de velocidad' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica la ley de Snell y explica el cambio de velocidad y desviación de un rayo luminoso al pasar a un medio más refringente.',
    evidence: 'Relaciona un mayor índice de refracción ($n_2 > n_1$) con la reducción de la velocidad de fase y la disminución del ángulo refractado respecto a la normal.',
    standard: 'Explico los fenómenos ópticos de reflexión, refracción y dispersión de la luz.',
    justification: 'Al pasar de un medio menos denso ópticamente a uno más denso ($n_2 > n_1$), la velocidad de propagación de la luz disminuye según $v = c/n$. Por la Ley de Snell, al aumentar $n$, el seno del ángulo debe disminuir ($\sin\\theta_2 = \\frac{n_1}{n_2}\\sin\\theta_1$), provocando que el haz refractado se doble acercándose hacia la línea normal perpendicular a la superficie.',
    invalidOptionsReasoning: {
      A: 'La luz viaja más lento en medios con mayor índice de refracción, no más rápido.',
      C: 'La luz sigue propagándose en el vidrio a unos $200.000\\text{ km/s}$, no se detiene a cero.',
      D: 'Hay un cambio sustancial de índice que genera refracción evidente.'
    },
    socraticHints: {
      recordar: '¿La luz viaja más rápido en el aire o en un vidrio denso y transparente?',
      comprender: '¿Hacia dónde se desvía el rayo cuando entra a un medio más denso (se acerca a la normal)?',
      aplicar: 'Relaciona $n = 1.5$ con menor velocidad y menor ángulo respecto a la normal.',
      analizar: '¿Qué opción afirma la disminución de velocidad y el acercamiento hacia la normal?'
    }
  },
  {
    id: 1106,
    grade: 11,
    questionNumber: 6,
    icfesCode: 'CN-11-06-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Termodinámica: Energía Libre de Gibbs ($\Delta G = \Delta H - T\Delta S$) y espontaneidad',
    contextText: `La espontaneidad de un proceso químico a temperatura y presión constantes viene determinada por el cambio en la Energía Libre de Gibbs:
$$\\Delta G = \\Delta H - T \\cdot \\Delta S$$
- Si $\\Delta G < 0$: El proceso es termodinámicamente espontáneo (exergónico).
- Si $\\Delta G > 0$: El proceso no es espontáneo (endergónico).
Para una reacción determinada, la variación de entalpía es altamente negativa ($\Delta H = -400\\text{ kJ/mol}$, muy exotérmica) y la variación de entropía es positiva ($\Delta S = +150\\text{ J/mol}\\cdot\\text{K}$, aumento del desorden molecular).`,
    statement: `¿Qué se puede afirmar sobre la espontaneidad de esta reacción a cualquier temperatura absoluta ($T > 0\\text{ K}$)?`,
    options: [
      { number: 1, letter: 'A', text: 'La reacción nunca es espontánea a ninguna temperatura' },
      { number: 2, letter: 'B', text: 'La reacción es espontánea a todas las temperaturas, porque tanto el término entálpico ($-\\Delta H$) como el término entrópico ($-T\\Delta S$) hacen que $\\Delta G$ sea siempre estrictamente negativo' },
      { number: 3, letter: 'C', text: 'Solo es espontánea por encima de $5.000\\text{ K}$' },
      { number: 4, letter: 'D', text: 'La reacción se encuentra en equilibrio estático congelado' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Evalúa la espontaneidad termodinámica de reacciones químicas a partir de los signos de $\Delta H$, $\Delta S$ y la temperatura en la ecuación de Gibbs.',
    evidence: 'Reconoce que cuando $\Delta H < 0$ y $\Delta S > 0$, el valor de $\Delta G$ es negativo para todo valor de $T > 0$.',
    standard: 'Aplico la Segunda Ley de la Termodinámica y la energía libre de Gibbs para predecir la espontaneidad química.',
    justification: 'En la ecuación $\\Delta G = \\Delta H - T\\Delta S$, si $\\Delta H < 0$ (negativo) y $\\Delta S > 0$ (positivo), el producto $-T\\Delta S$ siempre será negativo ya que la temperatura absoluta $T$ en Kelvin siempre es positiva. La suma de dos términos negativos da como resultado un $\\Delta G < 0$ sin importar la magnitud de la temperatura.',
    invalidOptionsReasoning: {
      A: 'Es espontánea en todo el rango térmico.',
      C: 'No requiere temperaturas extremas porque ambos factores termodinámicos favorecen la espontaneidad de forma cooperativa.',
      D: 'No está en equilibrio dinámico ($\Delta G = 0$), es fuertemente espontánea hacia los productos.'
    },
    socraticHints: {
      recordar: '¿Qué signo debe tener $\\Delta G$ para que una reacción ocurra sola espontáneamente (negativo)?',
      comprender: 'Si $\\Delta H$ es negativo y $-T\\Delta S$ también es negativo, ¿cuál es el signo de su suma?',
      aplicar: 'Verifica la regla clásica de termodinámica para $\\Delta H < 0$ y $\\Delta S > 0$.',
      analizar: '¿Qué opción concluye que la reacción es espontánea a todas las temperaturas?'
    }
  },
  {
    id: 1107,
    grade: 11,
    questionNumber: 7,
    icfesCode: 'CN-11-07-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Efecto Doppler en ondas acústicas y astronómicas',
    contextText: `Una ambulancia se desplaza a alta velocidad por la carrera Quinta de Ibagué con su sirena encendida emitiendo un sonido de frecuencia constante $f_0 = 800\\text{ Hz}$.
- Situación 1: La ambulancia se aproxima rápidamente hacia un observador estático parado en la acera.
- Situación 2: La ambulancia rebasa al observador y se aleja velozmente de él.`,
    statement: `De acuerdo con el Efecto Doppler, ¿qué frecuencias relativas percibirá el observador en las situaciones 1 y 2?`,
    options: [
      { number: 1, letter: 'A', text: 'Situación 1: Frecuencia más baja (sonido grave); Situación 2: Frecuencia más alta (sonido agudo)' },
      { number: 2, letter: 'B', text: 'Situación 1: Frecuencia más alta percibida (sonido más agudo por compresión de frentes de onda); Situación 2: Frecuencia más baja percibida (sonido más grave por estiramiento de ondas)' },
      { number: 3, letter: 'C', text: 'El observador percibe exactamente $800\\text{ Hz}$ inalterados en ambas situaciones' },
      { number: 4, letter: 'D', text: 'El sonido se apaga por completo al acercarse' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica el cambio aparente de frecuencia en ondas debido al movimiento relativo entre la fuente y el observador (Efecto Doppler).',
    evidence: 'Relaciona el acercamiento con frecuencias percibidas mayores (tono agudo) y el alejamiento con frecuencias menores (tono grave).',
    standard: 'Describo el efecto Doppler en fenómenos sonoros y astronómicos (corrimiento al rojo).',
    justification: 'Cuando la fuente sonora se mueve hacia el receptor, los frentes de onda se comprimen en la dirección del movimiento, reduciendo la longitud de onda aparente y aumentando la frecuencia percibida ($f\' > f_0$, tono más agudo). Al alejarse, las crestas se separan ($f\' < f_0$, tono más grave).',
    invalidOptionsReasoning: {
      A: 'Invierte las percepciones acústicas del efecto Doppler.',
      C: 'La frecuencia constante solo se percibiría si no hubiera movimiento relativo entre fuente y observador.',
      D: 'El sonido se escucha con mayor intensidad y frecuencia al aproximarse.'
    },
    socraticHints: {
      recordar: '¿Cómo escuchas la sirena de un carro de bomberos cuando viene de frente hacia ti (más aguda o más grave)?',
      comprender: '¿Y qué pasa con el sonido en el momento exacto en que pasa y se empieza a alejar (se vuelve más grave)?',
      aplicar: 'Asocia el acercamiento con frecuencia más alta (agudo) y el alejamiento con frecuencia más baja (grave).',
      analizar: '¿Qué opción define el tono más agudo en 1 y más grave en 2?'
    }
  },
  {
    id: 1108,
    grade: 11,
    questionNumber: 8,
    icfesCode: 'CN-11-08-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Biotecnología moderna: Tecnología del ADN recombinante y producción de insulina humana',
    contextText: `Antes de la década de 1980, la insulina para pacientes diabéticos se extraía del páncreas de cerdos y vacas, provocando reacciones alérgicas. Con la biotecnología del ADN recombinante:
1. Se aísla el gen humano de la insulina mediante enzimas de restricción.
2. El gen humano se inserta en un plásmido bacteriano circular (vector de clonación) usando la enzima ADN ligasa.
3. El plásmido recombinante se introduce en bacterias *Escherichia coli* competentes (transformación bacteriana).
4. Las bacterias cultivadas en biorreactores transcriben y traducen el gen, sintetizando insulina humana 100% idéntica y pura a escala industrial.`,
    statement: `¿Por qué las bacterias pueden leer correctamente el gen humano y fabricar la proteína de insulina humana funcional?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque las bacterias y los seres humanos tienen exactamente los mismos órganos digestivos' },
      { number: 2, letter: 'B', text: 'Porque el código genético es universal: los mismos tripletes de codones de ARNm codifican para los mismos aminoácidos en bacterias, plantas, animales y seres humanos' },
      { number: 3, letter: 'C', text: 'Porque las bacterias se transforman en células humanas' },
      { number: 4, letter: 'D', text: 'Porque la insulina no está compuesta por aminoácidos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el fundamento biológico de la ingeniería genética basado en la universalidad del código genético.',
    evidence: 'Reconoce que la conservación evolutiva del código genético permite la expresión heteróloga de genes eucariotas en procariotas.',
    standard: 'Explico las aplicaciones de la ingeniería genética y el ADN recombinante en la medicina y la industria farmacéutica.',
    justification: 'El código genético es universal (con mínimas excepciones en mitocondrias): un codón como $\\text{AUG}$ codifica para metionina y $\\text{GAG}$ para ácido glutámico tanto en una bacteria como en el ser humano. Esta propiedad evolutiva compartida hace posible la expresión de proteínas recombinantes humanas en microorganismos.',
    invalidOptionsReasoning: {
      A: 'Las bacterias son procariotas unicelulares sin órganos ni tejidos.',
      C: 'La bacteria sigue siendo una bacteria procariota portadora de un plásmido transgénico.',
      D: 'La insulina es una hormona polipeptídica formada por 51 aminoácidos.'
    },
    socraticHints: {
      recordar: '¿Qué significa que el "código genético sea universal" en todos los seres vivos del planeta?',
      comprender: '¿Por qué el ribosoma de una bacteria puede leer una receta de ADN humano sin equivocarse?',
      aplicar: 'Conecta la universalidad del código genético con la síntesis de proteínas transgénicas.',
      analizar: '¿Qué opción argumenta la universalidad del código genético en todos los reinos?'
    }
  },
  {
    id: 1109,
    grade: 11,
    questionNumber: 9,
    icfesCode: 'CN-11-09-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Electroquímica: Celdas galvánicas (Pila de Daniell) y Potenciales estándar ($E^\\circ$)',
    contextText: `En una celda galvánica de Daniell a 25 °C:
- Ánodo (semicelda de oxidación): Electrodo de $\\text{Zn}$ sumergido en $\\text{ZnSO}_4(1\\text{ M})$: $\\text{Zn}_{(s)} \\longrightarrow \\text{Zn}^{2+}_{(aq)} + 2e^-$ ($E^\\circ_{\\text{oxidación}} = +0.76\\text{ V}$).
- Cátodo (semicelda de reducción): Electrodo de $\\text{Cu}$ sumergido en $\\text{CuSO}_4(1\\text{ M})$: $\\text{Cu}^{2+}_{(aq)} + 2e^- \\longrightarrow \\text{Cu}_{(s)}$ ($E^\\circ_{\\text{reducción}} = +0.34\\text{ V}$).
- Ambas semiceldas están conectadas por un circuito externo metálico con un voltímetro y un puente salino de $KCl$.`,
    statement: `¿En qué dirección fluyen los electrones por el cable externo y cuál es la fuerza electromotriz estándar ($E^\\circ_{\\text{celda}}$) que marca el voltímetro?`,
    options: [
      { number: 1, letter: 'A', text: 'De cátodo a ánodo; Voltaje = $0.42\\text{ V}$' },
      { number: 2, letter: 'B', text: 'Desde el ánodo de zinc hacia el cátodo de cobre; Fuerza electromotriz $E^\\circ_{\\text{celda}} = +1.10\\text{ Voltios}$ ($0.76 + 0.34 = 1.10\\text{ V}$)' },
      { number: 3, letter: 'C', text: 'Los electrones no fluyen por el cable' },
      { number: 4, letter: 'D', text: 'De cobre a zinc; Voltaje = $-1.10\\text{ V}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Determina el sentido del flujo de electrones y calcula el potencial estándar de una celda galvánica a partir de potenciales de reducción.',
    evidence: 'Aplica $E^\\circ_{\\text{celda}} = E^\\circ_{\\text{cátodo}} - E^\\circ_{\\text{ánodo}}$ reconociendo que los electrones viajan del ánodo al cátodo.',
    standard: 'Calculo el potencial estándar y explico el funcionamiento de celdas galvánicas y electrolíticas.',
    justification: 'En las pilas galvánicas los electrones son liberados en el ánodo por oxidación y viajan espontáneamente por el circuito exterior hacia el cátodo donde ocurre la reducción. El potencial estándar total de la pila de Daniell es: $E^\\circ_{\\text{celda}} = E^\\circ_{\\text{cátodo}} - E^\\circ_{\\text{ánodo}} = +0.34\\text{ V} - (-0.76\\text{ V}) = +1.10\\text{ V}$.',
    invalidOptionsReasoning: {
      A: 'Los electrones nunca van del cátodo al ánodo en una celda galvánica espontánea.',
      C: 'El flujo de electrones a través del cable externo es precisamente la corriente eléctrica generada.',
      D: 'El voltaje de una celda galvánica espontánea siempre es estrictamente positivo ($+1.10\\text{ V}$).'
    },
    socraticHints: {
      recordar: '¿Dónde se liberan los electrones (ánodo) y a dónde van a ser capturados (cátodo)?',
      comprender: 'Suma el potencial de oxidación del zinc ($+0.76\\text{ V}$) con el de reducción del cobre ($+0.34\\text{ V}$).',
      aplicar: 'Calcula: $0.76 + 0.34$.',
      analizar: '¿Qué opción indica el flujo del ánodo de Zn al cátodo de Cu con $E^\\circ = +1.10\\text{ V}$?'
    }
  },
  {
    id: 1110,
    grade: 11,
    questionNumber: 10,
    icfesCode: 'CN-11-10-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Física Moderna: Efecto Fotoeléctrico de Einstein ($E = h \\cdot f$)',
    contextText: `En el experimento del efecto fotoeléctrico, una placa metálica de cesio tiene una función de trabajo o energía de umbral $\\Phi = 2.1\\text{ eV}$.
- Si se ilumina la placa con luz roja de baja frecuencia ($f_{\\text{roja}} = 4.3 \\times 10^{14}\\text{ Hz}$, energía de fotón $E = 1.8\\text{ eV}$), no se emite ningún electrón, sin importar qué tan intensa sea la luz ni cuántas horas permanezca encendida.
- Si se ilumina con luz ultravioleta de alta frecuencia ($f_{\\text{UV}} = 1.0 \\times 10^{15}\\text{ Hz}$, energía de fotón $E = 4.1\\text{ eV}$), se emiten electrones instantáneamente con una energía cinética máxima:
$$E_{k,\\text{máx}} = h f - \\Phi = 4.1\\text{ eV} - 2.1\\text{ eV} = 2.0\\text{ eV}$$`,
    statement: `¿Qué conclusión revolucionaria formuló Albert Einstein para explicar este fenómeno, por la cual recibió el Premio Nobel de Física?`,
    options: [
      { number: 1, letter: 'A', text: 'La luz es una onda puramente continua sin partículas' },
      { number: 2, letter: 'B', text: 'La luz está cuantizada en paquetes discretos de energía llamados fotones ($E = hf$), y la emisión del electrón depende de la energía individual de cada fotón (su frecuencia) y no de la intensidad del haz' },
      { number: 3, letter: 'C', text: 'Los electrones no tienen carga eléctrica' },
      { number: 4, letter: 'D', text: 'El calor del metal destruye los átomos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica el efecto fotoeléctrico y la naturaleza cuántica corpuscular de la radiación electromagnética (fotones).',
    evidence: 'Relaciona la frecuencia del fotón incidente con la superación de la función de trabajo y la energía cinética del fotoelectrón.',
    standard: 'Explico los fundamentos de la física cuántica (efecto fotoeléctrico y dualidad onda-partícula).',
    justification: 'Einstein postuló que la luz se comporta como un flujo de partículas cuánticas (fotones) con energía $E = hf$. Cada fotoelectrón es expulsado por la colisión uno a uno con un solo fotón. Si la energía del fotón es menor a la función de trabajo del metal ($hf < \\Phi$), no hay emisión independientemente de la intensidad luminosa.',
    invalidOptionsReasoning: {
      A: 'La física clásica ondulatoria continua fracasó precisamente al intentar explicar el efecto fotoeléctrico.',
      C: 'Los electrones poseen carga negativa elemental invariable ($e = -1.6 \\times 10^{-19}\\text{ C}$).',
      D: 'La emisión fotoeléctrica es instantánea y no requiere calentamiento térmico del metal.'
    },
    socraticHints: {
      recordar: '¿Cómo llamó Einstein a las partículas o paquetes de energía de la luz?',
      comprender: '¿Por qué la luz roja no saca electrones pero la luz ultravioleta sí los expulsa de inmediato?',
      aplicar: 'Asocia la energía del fotón ($E = hf$) con la frecuencia de la luz.',
      analizar: '¿Qué opción define la cuantización de la luz en fotones y la dependencia de la frecuencia?'
    }
  },
  {
    id: 1111,
    grade: 11,
    questionNumber: 11,
    icfesCode: 'CN-11-11-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cambio climático y acidificación de los océanos por absorción de $CO_2$',
    contextText: `Los océanos han absorbido más del 30% de todo el dióxido de carbono ($CO_2$) emitido por actividades humanas desde la era industrial. Al disolverse en el agua marina, el $CO_2$ reacciona formando ácido carbónico, el cual se disocia liberando protones de hidrógeno:
$$\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$$
Los iones $\\text{H}^+$ libres reaccionan con los iones carbonato ($\text{CO}_3^{2-}$), reduciendo drásticamente su disponibilidad en el agua de mar.`,
    statement: `¿Cuál es la consecuencia biológica directa de la acidificación marina para los corales y moluscos con concha?`,
    options: [
      { number: 1, letter: 'A', text: 'Sus conchas se vuelven cinco veces más gruesas y duras' },
      { number: 2, letter: 'B', text: 'Se dificulta la calcificación y se disuelven los esqueletos y conchas de carbonato de calcio ($CaCO_3$) de corales, caracoles y fitoplancton calcáreo, colapsando los arrecifes' },
      { number: 3, letter: 'C', text: 'Los corales comienzan a hacer fotosíntesis sin luz' },
      { number: 4, letter: 'D', text: 'El agua del mar se convierte en agua dulce potable' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Explica los fundamentos químicos de la acidificación oceánica y sus consecuencias ecológicas en ecosistemas marinos.',
    evidence: 'Relaciona el descenso del pH oceánico con la disminución de iones carbonato y la disolución de estructuras de $CaCO_3$.',
    standard: 'Evalúo el impacto del cambio climático en la alteración fisicoquímica y biológica de los océanos.',
    justification: 'Los organismos marinos calcificadores requieren iones carbonato ($\text{CO}_3^{2-}$) para construir sus conchas y esqueletos de $CaCO_3$. Al descender el pH, el exceso de protones agota los iones carbonato e incluso disuelve las estructuras calcáreas ya formadas, amenazando la base de las redes tróficas marinas.',
    invalidOptionsReasoning: {
      A: 'La acidez disuelve y debilita las conchas, no las endurece.',
      C: 'La fotosíntesis de las zooxantelas simbiontes requiere luz solar.',
      D: 'La salinidad global se mantiene y el agua se vuelve más ácida, no dulce.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a una cáscara de huevo o a una concha de mar cuando la metes en vinagre o ácido?',
      comprender: '¿Cómo afecta el agua de mar más ácida a los corales y caracoles que fabrican su concha de carbonato de calcio?',
      aplicar: 'Conecta la menor disponibilidad de $\text{CO}_3^{2-}$ con la dificultad para calcificar.',
      analizar: '¿Qué opción señala la disolución de esqueletos de carbonato de calcio y el colapso de arrecifes?'
    }
  },
  {
    id: 1112,
    grade: 11,
    questionNumber: 12,
    icfesCode: 'CN-11-12-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Química Ácido-Base: Soluciones amortiguadoras (Buffer o Tampón fisiológico)',
    contextText: `El pH de la sangre humana debe mantenerse en un rango homeostático muy estrecho entre $7.35$ y $7.45$. Esto se logra gracias al sistema amortiguador del bicarbonato:
$$\\text{CO}_{2(aq)} + \\text{H}_2\\text{O}_{(l)} \\rightleftharpoons \\text{H}_2\\text{CO}_{3(aq)} \\rightleftharpoons \\text{H}^+_{(aq)} + \\text{HCO}_{3(aq)}^-$$
Una solución buffer está compuesta por un ácido débil ($\text{H}_2\text{CO}_3$) y su base conjugada ($\text{HCO}_3^-$).`,
    statement: `¿Cómo responde el buffer sanguíneo cuando durante un ejercicio físico intenso los músculos vierten ácido láctico liberando un exceso de iones hidronio ($\text{H}^+$) al torrente sanguíneo?`,
    options: [
      { number: 1, letter: 'A', text: 'El ácido carbónico se disocia produciendo aún más protones $\\text{H}^+$' },
      { number: 2, letter: 'B', text: 'Los iones bicarbonato ($\\text{HCO}_3^-$) captan el exceso de protones $\\text{H}^+$, formando ácido carbónico que se descompone en $\\text{CO}_2$ y agua, eliminándose el $\\text{CO}_2$ por hiperventilación pulmonar para estabilizar el pH' },
      { number: 3, letter: 'C', text: 'El pH cae bruscamente a 1.0 matando al atleta de inmediato' },
      { number: 4, letter: 'D', text: 'La sangre se convierte en un sólido cristalino' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica el mecanismo químico de las soluciones amortiguadoras en el mantenimiento de la homeostasis del pH fisiológico.',
    evidence: 'Aplica el principio de Le Châtelier al sistema amortiguador de ácido carbónico/bicarbonato ante adición de ácido.',
    standard: 'Explico el funcionamiento de soluciones amortiguadoras (buffers) en sistemas biológicos e industriales.',
    justification: 'Al ingresar protones $\text{H}^+$, la base conjugada $\text{HCO}_3^-$ los neutraliza desplazando el equilibrio hacia la izquierda formando $\text{H}_2\text{CO}_3$, el cual se transforma en $\text{CO}_2 + \text{H}_2\text{O}$ en los capilares pulmonares, siendo exhalado por respiración rápida para evitar la acidosis metabólica.',
    invalidOptionsReasoning: {
      A: 'El ácido carbónico no aporta más protones, sino que se forma al captar los iones excedentes.',
      C: 'Precisamente la función amortiguadora previene las fluctuaciones letales de pH.',
      D: 'El sistema vascular mantiene su fluidez plasmática normal.'
    },
    socraticHints: {
      recordar: '¿Quién es la base que atrapa a los protones $\\text{H}^+$ en el buffer de la sangre (el bicarbonato)?',
      comprender: '¿Cómo ayuda la respiración rápida (hiperventilación) a botar el exceso de $\\text{CO}_2$?',
      aplicar: 'Relaciona el trabajo conjunto del bicarbonato químico y los pulmones para estabilizar el pH.',
      analizar: '¿Qué opción describe la neutralización por bicarbonato y eliminación de $\\text{CO}_2$ por ventilación pulmonar?'
    }
  },
  {
    id: 1113,
    grade: 11,
    questionNumber: 13,
    icfesCode: 'CN-11-13-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Termodinámica: Ciclos térmicos y Segunda Ley (Eficiencia de Carnot)',
    contextText: `Una máquina térmica ideal de Carnot opera entre dos focos térmicos:
- Foco caliente (caldera): $T_{\\text{caliente}} = 600\\text{ K}$ ($327\\text{ }^\\circ\\text{C}$).
- Foco frío (refrigerante): $T_{\\text{frío}} = 300\\text{ K}$ ($27\\text{ }^\\circ\\text{C}$).
La eficiencia teórica máxima de una máquina de Carnot viene dada por:
$$\\eta = 1 - \\frac{T_{\\text{frío}}}{T_{\\text{caliente}}}$$`,
    statement: `¿Cuál es la eficiencia máxima teórica alcanzable por esta máquina térmica?`,
    options: [
      { number: 1, letter: 'A', text: '$100\\%$ de eficiencia perfecta' },
      { number: 2, letter: 'B', text: '$50\\%$ de eficiencia ($0.50$)' },
      { number: 3, letter: 'C', text: '$200\\%$ de eficiencia' },
      { number: 4, letter: 'D', text: '$0\\%$ de eficiencia' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la eficiencia teórica máxima de una máquina térmica aplicando el teorema de Carnot.',
    evidence: 'Resuelve $\\eta = 1 - (T_F / T_C)$ utilizando temperaturas absolutas en Kelvin.',
    standard: 'Aplico la Segunda Ley de la Termodinámica al análisis de máquinas térmicas y ciclos de Carnot.',
    justification: 'Aplicando la fórmula de Carnot: $\\eta = 1 - \\frac{300\\text{ K}}{600\\text{ K}} = 1 - 0.50 = 0.50$, es decir, el $50\\%$. Ninguna máquina real o ideal que opere entre estos dos focos puede superar este límite termodinámico.',
    invalidOptionsReasoning: {
      A: 'Una eficiencia del $100\\%$ violaría el enunciado de Kelvin-Planck de la Segunda Ley de la Termodinámica.',
      C: 'Una eficiencia superior al $100\\%$ violaría la Primera Ley de Conservación de la Energía.',
      D: 'La máquina sí produce trabajo útil neto ($W = Q_H - Q_C$).'
    },
    socraticHints: {
      recordar: '¿Cuál es la fórmula de la eficiencia de Carnot ($\eta = 1 - T_F / T_C$)?',
      comprender: 'Divide $300$ entre $600$ ($0.5$).',
      aplicar: 'Resta: $1 - 0.5 = 0.50$.',
      analizar: '¿Qué opción corresponde a un $50\\%$ de eficiencia máxima teórica?'
    }
  },
  {
    id: 1114,
    grade: 11,
    questionNumber: 14,
    icfesCode: 'CN-11-14-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Indagación: Dinámica presa-depredador en el modelo de Lotka-Volterra',
    contextText: `En una reserva natural se monitorean las poblaciones de liebres (presas) y linces (depredadores) durante 20 años:
- Se observa un patrón de oscilaciones cíclicas acopladas desfasadas en el tiempo: cuando la población de liebres es máxima, la de linces comienza a crecer exponencialmente.
- Al aumentar los linces, la depredación excesiva reduce bruscamente la población de liebres.
- Al escasear el alimento, la población de linces colapsa por hambruna, lo que permite que las pocas liebres supervivientes vuelvan a reproducirse e inicien un nuevo ciclo.`,
    statement: `¿Qué conclusión ecológica fundamental se deduce de la interacción entre ambas poblaciones según el modelo de Lotka-Volterra?`,
    options: [
      { number: 1, letter: 'A', text: 'Los linces pueden sobrevivir sin comer liebres indefinidamente' },
      { number: 2, letter: 'B', text: 'Existe una autorregulación poblacional dependiente de la densidad mediada por retroalimentación negativa que mantiene el equilibrio dinámico del ecosistema' },
      { number: 3, letter: 'C', text: 'Las liebres causan la extinción total del lince' },
      { number: 4, letter: 'D', text: 'El clima es el único factor que afecta a las dos especies' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Analiza curvas poblacionales presa-depredador deduciendo los principios de autorregulación y retroalimentación en comunidades ecológicas.',
    evidence: 'Interpreta los desfases temporales en las curvas de abundancia del modelo clásico de Lotka-Volterra.',
    standard: 'Interpreto modelos matemáticos y gráficos de dinámica de poblaciones en ecología.',
    justification: 'Las fluctuaciones acopladas evidencian un bucle de retroalimentación negativa denso-dependiente: el tamaño poblacional de la presa determina la tasa de natalidad del depredador, y la presión depredadora modula la mortalidad de la presa, logrando un equilibrio metaestable.',
    invalidOptionsReasoning: {
      A: 'El lince es un carnívoro especialista cuya supervivencia depende estrechamente de la abundancia de liebres.',
      C: 'Ninguna de las dos especies se extingue; coexisten en ciclos fluctuantes armónicos.',
      D: 'La interacción biótica interespecífica directa es el motor primordial de las oscilaciones descritas.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a los depredadores cuando hay muchas presas? ¿Y qué le pasa a las presas cuando hay demasiados depredadores?',
      comprender: '¿Cómo se llama en ecología el balance dinámico donde ambas especies se regulan mutuamente en ciclos?',
      aplicar: 'Relaciona los picos de las curvas con la autorregulación denso-dependiente.',
      analizar: '¿Qué opción define la autorregulación por retroalimentación negativa y equilibrio dinámico?'
    }
  },
  {
    id: 1115,
    grade: 11,
    questionNumber: 15,
    icfesCode: 'CN-11-15-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Producto de solubilidad ($K_{ps}$) y precipitación de sales poco solubles',
    contextText: `Para la disolución y equilibrio de precipitación del cloruro de plata ($AgCl$):
$$\\text{AgCl}_{(s)} \\rightleftharpoons \\text{Ag}^+_{(aq)} + \\text{Cl}^-_{(aq)}$$
A 25 °C, la constante del producto de solubilidad es $K_{ps} = [\\text{Ag}^+] [\\text{Cl}^-] = 1.0 \\times 10^{-10}$.
En un matraz se mezclan iones plata y cloruro alcanzando concentraciones de $[\\text{Ag}^+] = 1.0 \\times 10^{-4}\\text{ M}$ y $[\\text{Cl}^-] = 1.0 \\times 10^{-4}\\text{ M}$.
El cociente de reacción iónico es $Q = [\\text{Ag}^+] [\\text{Cl}^-] = (1.0 \\times 10^{-4}) \\times (1.0 \\times 10^{-4}) = 1.0 \\times 10^{-8}$.`,
    statement: `Al comparar $Q$ con $K_{ps}$ ($1.0 \\times 10^{-8} > 1.0 \\times 10^{-10}$), ¿qué se observará en la solución?`,
    options: [
      { number: 1, letter: 'A', text: 'La solución queda insaturada y no precipita nada' },
      { number: 2, letter: 'B', text: 'La solución está sobresaturada ($Q > K_{ps}$) y ocurrirá la precipitación inmediata de un sólido blanco de $\\text{AgCl}_{(s)}$ hasta restablecer el equilibrio' },
      { number: 3, letter: 'C', text: 'El agua entra en ebullición' },
      { number: 4, letter: 'D', text: 'La constante $K_{ps}$ se multiplica por 1.000' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Predice la formación de precipitados comparando el cociente iónico ($Q$) con la constante de producto de solubilidad ($K_{ps}$).',
    evidence: 'Reconoce que cuando $Q > K_{ps}$ el sistema precipita la fase sólida para retornar al equilibrio saturado.',
    standard: 'Aplico los equilibrios de solubilidad ($K_{ps}$) para predecir la formación de precipitados en soluciones iónicas.',
    justification: 'Si el producto iónico $Q$ supera la constante $K_{ps}$ ($Q > K_{ps}$), la concentración de iones excede el límite de solubilidad termodinámico (solución sobresaturada). El exceso de iones precipita espontáneamente en forma de sal sólida insoluble hasta que el producto de iones disueltos iguale exactamente a $K_{ps}$.',
    invalidOptionsReasoning: {
      A: 'Para que no precipite se requeriría $Q \\le K_{ps}$.',
      C: 'Las reacciones de precipitación ocurren a temperatura ambiente sin calentamiento extremo.',
      D: 'La constante $K_{ps}$ es fija a una temperatura dada y no se altera por concentraciones iniciales.'
    },
    socraticHints: {
      recordar: '¿Qué ocurre cuando el producto de los iones disueltos ($Q$) es mayor que el límite permitido ($K_{ps}$)?',
      comprender: 'Compara: $10^{-8}$ es 100 veces mayor que $10^{-10}$. ¿Cabe toda esa sal disuelta?',
      aplicar: 'Asocia $Q > K_{ps}$ con solución sobresaturada y formación de precipitado sólido.',
      analizar: '¿Qué opción señala la precipitación inmediata de $\\text{AgCl}$ sólido?'
    }
  },
  {
    id: 1116,
    grade: 11,
    questionNumber: 16,
    icfesCode: 'CN-11-16-EF-F',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Relatividad Especial de Einstein: Dilatación temporal y contracción de longitud',
    contextText: `Según la Teoría de la Relatividad Especial de Einstein (1905), la velocidad de la luz en el vacío ($c \\approx 300.000\\text{ km/s}$) es una constante universal absoluta invariable para todos los observadores inerciales.
Una nave espacial viaja respecto a la Tierra a una velocidad relativista de $v = 0.8 c$ ($80\\%$ de la velocidad de la luz). El factor de Lorentz viene dado por:
$$\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}} = \\frac{1}{\\sqrt{1 - (0.8)^2}} = \\frac{1}{\\sqrt{0.36}} = \\frac{1}{0.6} = 1.67$$`,
    statement: `¿Qué observará un observador estacionario en la Tierra respecto al reloj del astronauta a bordo de la nave que viaja a $0.8 c$?`,
    options: [
      { number: 1, letter: 'A', text: 'El reloj del astronauta avanza mucho más rápido' },
      { number: 2, letter: 'B', text: 'El reloj del astronauta avanza más lento (dilatación del tiempo relativista: $\\Delta t = \\gamma \\Delta t_0$)' },
      { number: 3, letter: 'C', text: 'El tiempo se detiene por completo para siempre en todo el universo' },
      { number: 4, letter: 'D', text: 'No hay ninguna diferencia con los relojes terrestres' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica las consecuencias de los postulados de la relatividad especial en la dilatación temporal y la cinemática relativista.',
    evidence: 'Aplica la transformación de tiempo propio $\Delta t = \gamma \Delta t_0$ concluyendo que los relojes en movimiento marchan más lento respecto a observadores estacionarios.',
    standard: 'Comprendo los postulados básicos de la física relativista y sus implicaciones espacio-temporales.',
    justification: 'Por el postulado de constancia de la velocidad de la luz, el tiempo no es absoluto. Para un observador en reposo relativo en la Tierra, el intervalo temporal medido en un sistema en movimiento a velocidades cercanas a $c$ se dilata ($\Delta t = \\gamma \\Delta t_0$), por lo que el reloj del astronauta marcha más lento.',
    invalidOptionsReasoning: {
      A: 'La dilatación hace que el tiempo transcurra más despacio, nunca más rápido.',
      C: 'El tiempo solo se detendría hipotéticamente a la velocidad exacta de la luz ($v=c$), inaccesible para cuerpos con masa en reposo.',
      D: 'La física clásica newtoniana falla a velocidades relativistas donde los efectos de $\\gamma$ son medibles y comprobados con satélites GPS.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa al tiempo para un astronauta que viaja casi a la velocidad de la luz según Einstein (pasa más lento)?',
      comprender: '¿Cómo se llama la ecuación $\\Delta t = \\gamma \\Delta t_0$ (dilatación temporal)?',
      aplicar: 'Asocia velocidades relativistas con el retraso de los relojes en movimiento.',
      analizar: '¿Qué opción describe la dilatación del tiempo y el avance más lento del reloj del astronauta?'
    }
  },
  {
    id: 1117,
    grade: 11,
    questionNumber: 17,
    icfesCode: 'CN-11-17-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Epigenética: Metilación del ADN y modificación de histonas',
    contextText: `Dos gemelos monocigóticos idénticos nacen con exactamente la misma secuencia de nucleótidos en su genoma ($100\\%$ idénticos genéticamente). Sin embargo, a los 50 años de edad presentan notorias diferencias en su salud: uno desarrolló cáncer de colon y diabetes, mientras que el otro se mantiene completamente sano.
Los análisis moleculares revelan que sus genes no sufrieron mutaciones en la secuencia de letras ($A, T, C, G$), pero presentan marcadas diferencias en los patrones de metilación de citosinas en islas CpG y acetilación de colas de histonas.`,
    statement: `¿Qué rama de la biología molecular moderna explica cómo los factores ambientales y el estilo de vida pueden regular la expresión o silenciamiento de los genes sin alterar la secuencia de ADN subyacente?`,
    options: [
      { number: 1, letter: 'A', text: 'La paleontología de vertebrados' },
      { number: 2, letter: 'B', text: 'La epigenética' },
      { number: 3, letter: 'C', text: 'La física cuántica de partículas' },
      { number: 4, letter: 'D', text: 'La taxonomía linneana clásica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Reconoce los mecanismos epigenéticos (metilación del ADN y remodelación de cromatina) en la regulación de la expresión génica y su interacción con el ambiente.',
    evidence: 'Explica la divergencia fenotípica en gemelos monocigóticos a partir de modificaciones epigenómicas adquiridas.',
    standard: 'Explico los avances de la genética moderna, la epigenética y su impacto en la salud humana.',
    justification: 'La epigenética estudia los cambios heredables en la función génica que ocurren sin modificaciones en la secuencia del ADN (como la metilación del ADN y modificaciones covalentes de histonas), regulando si un gen se transcribe activamente o permanece silenciado por condensación de la cromatina.',
    invalidOptionsReasoning: {
      A: 'La paleontología estudia los fósiles de especies extintas.',
      C: 'La física de partículas estudia quarks y leptones subatómicos.',
      D: 'La taxonomía linneana clasifica organismos por reinos y órdenes morfológicos.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama el campo de la ciencia que estudia los cambios sobre el ADN ("epi" = por encima de) sin cambiar las letras?',
      comprender: '¿Por qué la alimentación, el estrés y el ambiente pueden "apagar" o "encender" genes en gemelos idénticos?',
      aplicar: 'Asocia la metilación del ADN con la Epigenética.',
      analizar: '¿Qué opción identifica el término Epigenética?'
    }
  },
  {
    id: 1118,
    grade: 11,
    questionNumber: 18,
    icfesCode: 'CN-11-18-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Edición genética CRISPR-Cas9 y bioética médica',
    contextText: `El sistema biotecnológico CRISPR-Cas9 (derivado de un mecanismo de defensa inmune bacteriano contra bacteriófagos) funciona como unas "tijeras moleculares guiadas por ARN" capaces de cortar, editar o sustituir secuencias genéticas específicas en células vivas con una precisión milimétrica.
Su aplicación en terapia génica somática permite curar enfermedades genéticas letales como la anemia falciforme o la fibrosis quística. Sin embargo, su aplicación en embriones humanos (línea germinal) genera intensos debates éticos mundiales.`,
    statement: `¿Cuál es la principal preocupación bioética internacional respecto a la edición genética en la línea germinal humana y embriones?`,
    options: [
      { number: 1, letter: 'A', text: 'Que no produce ningún cambio en el ADN' },
      { number: 2, letter: 'B', text: 'Que las modificaciones genéticas introducidas en embriones son permanentes y hereditarias para todas las generaciones futuras, abriendo riesgos de eugenesia, creación de desigualdades biológicas y mutaciones imprevistas fuera de diana (*off-target*)' },
      { number: 3, letter: 'C', text: 'Que el procedimiento es demasiado barato' },
      { number: 4, letter: 'D', text: 'Que cura demasiadas enfermedades' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Evalúa dilemas bioéticos y sociales derivados del uso de tecnologías de edición genética en la línea germinal humana.',
    evidence: 'Distingue entre terapia génica en células somáticas (no heredable) y edición de la línea germinal (heredable con riesgos eugenésicos).',
    standard: 'Debato críticamente sobre las implicaciones bioéticas, sociales y legales de las nuevas biotecnologías genómicas.',
    justification: 'A diferencia de las células somáticas, cualquier edición en células germinales o cigotos se transmite a toda la progenie. Esto plantea dilemas bioéticos mayúsculos: consentimiento informado de generaciones no nacidas, posibles efectos adversos no detectados y el riesgo de seleccionar rasgos cosméticos no médicos (eugenesia).',
    invalidOptionsReasoning: {
      A: 'CRISPR-Cas9 tiene una altísima capacidad de modificación genómica directa.',
      C: 'El costo no es el núcleo del dilema bioético sobre la integridad de la especie humana.',
      D: 'El debate no es contra la curación de enfermedades, sino sobre los límites éticos en la línea germinal.'
    },
    socraticHints: {
      recordar: '¿Qué diferencia hay entre curar las células de un paciente adulto y modificar los genes de un embrión que tendrá hijos y nietos?',
      comprender: '¿Por qué la comunidad científica mundial pide regular con prudencia la modificación de bebés por encargo (eugenesia)?',
      aplicar: 'Identifica la herencia permanente a futuras generaciones y los riesgos fuera de diana.',
      analizar: '¿Qué opción resume con rigor bioético las implicaciones de modificar la línea germinal?'
    }
  },
  {
    id: 1119,
    grade: 11,
    questionNumber: 19,
    icfesCode: 'CN-11-19-EF-Q',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Química Orgánica: Reacciones de esterificación y saponificación',
    contextText: `La síntesis del acetato de etilo (éster con olor a frutas) se realiza mediante la reacción de esterificación de Fischer:
$$\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xlongequal[\\Delta]{\\text{H}_2\\text{SO}_4} \\text{CH}_3\\text{COOCH}_2\\text{CH}_3 + \\text{H}_2\\text{O}$$
En esta reacción, un ácido carboxílico (ácido acético) reacciona con un alcohol primario (etanol) en medio ácido catalítico para formar un éster y agua.`,
    statement: `Por el contrario, cuando un éster como un triglicérido reacciona en caliente con una base fuerte acuosa como hidróxido de sodio ($NaOH$) en una reacción de hidrólisis básica, ¿qué productos fundamentales se obtienen en el proceso denominado saponificación?`,
    options: [
      { number: 1, letter: 'A', text: 'Gas metano y diamantes' },
      { number: 2, letter: 'B', text: 'Glicerol (glicerina) y sales sódicas de ácidos grasos (jabón)' },
      { number: 3, letter: 'C', text: 'Ácido clorhídrico puro' },
      { number: 4, letter: 'D', text: 'Polietileno plástico' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Diferencia las reacciones orgánicas de esterificación de la hidrólisis básica de ésteres (saponificación).',
    evidence: 'Identifica la obtención de sales de ácidos grasos (jabones) y glicerol a partir de la saponificación alcalina de lípidos.',
    standard: 'Explico las reacciones de síntesis e hidrólisis de ésteres y biomoléculas lipídicas.',
    justification: 'La saponificación es la hidrólisis alcalina de los enlaces éster de los triglicéridos con una base fuerte ($NaOH$ o $KOH$), rompiendo la molécula para liberar glicerol (propanotriol) y las sales de sodio o potasio de los ácidos grasos, las cuales constituyen los jabones tensoactivos.',
    invalidOptionsReasoning: {
      A: 'No se generan hidrocarburos gaseosos ni carbono cristalino en forma de diamante.',
      C: 'Se utilizan bases fuertes ($NaOH$), por lo que no se produce ácido clorhídrico.',
      D: 'El polietileno es un polímero de adición sintetizado a partir de etileno gaseoso.'
    },
    socraticHints: {
      recordar: '¿Cómo se elabora el jabón tradicional a partir de grasas o aceites con soda cáustica ($NaOH$)?',
      comprender: '¿Cómo se llama la reacción química que produce jabón y glicerina (saponificación)?',
      aplicar: 'Empareja los productos de la saponificación: jabón y glicerol.',
      analizar: '¿Qué opción describe la formación de glicerol y sales de ácidos grasos (jabón)?'
    }
  },
  {
    id: 1120,
    grade: 11,
    questionNumber: 20,
    icfesCode: 'CN-11-20-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Evolución molecular: Filogenia molecular y reloj molecular basado en citocromo c',
    contextText: `El citocromo c es una proteína mitocondrial esencial para la respiración celular presente en todos los eucariotas. Al secuenciar los 104 aminoácidos de su cadena polipeptídica en diferentes especies y compararlos con la secuencia humana:
- Chimpancé: 0 diferencias de aminoácidos ($100\\%$ de identidad con humanos).
- Mono Rhesus: 1 diferencia de aminoácido.
- Caballo: 12 diferencias de aminoácidos.
- Paloma: 12 diferencias de aminoácidos.
- Rana toro: 20 diferencias de aminoácidos.
- Levadura de panadería: 44 diferencias de aminoácidos.`,
    statement: `¿Qué conclusión evolutiva fundamental se deriva directamente de los datos de secuenciación de esta proteína?`,
    options: [
      { number: 1, letter: 'A', text: 'Los seres humanos están más cercanamente emparentados con las levaduras que con los chimpancés' },
      { number: 2, letter: 'B', text: 'El grado de similitud en las secuencias de aminoácidos es directamente proporcional a la cercanía filogenética, demostrando que los seres humanos comparten un ancestro común más reciente con los chimpancés' },
      { number: 3, letter: 'C', text: 'El citocromo c no tiene ninguna relación con la evolución biológica' },
      { number: 4, letter: 'D', text: 'Todas las especies surgieron simultáneamente sin ningún parentesco genético' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Construye e interpreta árboles filogenéticos a partir de datos de divergencia en secuencias homólogas de proteínas y ADN (reloj molecular).',
    evidence: 'Relaciona un menor número de diferencias aminoacídicas con un tiempo de divergencia más reciente a partir de un ancestro común.',
    standard: 'Utilizo evidencias moleculares y bioquímicas para reconstruir relaciones filogenéticas entre los seres vivos.',
    justification: 'A medida que dos linajes divergen en el tiempo a partir de un ancestro común, acumulan mutaciones neutrales en su ADN a una tasa relativamente constante (hipótesis del reloj molecular). La identidad total entre chimpancés y humanos (0 diferencias) demuestra su proximidad evolutiva y divergencia reciente.',
    invalidOptionsReasoning: {
      A: 'Las levaduras tienen 44 diferencias, siendo los organismos más lejanos del grupo.',
      C: 'Las secuencias moleculares homólogas son una de las pruebas más sólidas y cuantificables de la evolución biológica.',
      D: 'El gradiente progresivo de mutaciones ($0 \\to 1 \\to 12 \\to 20 \\to 44$) refleja el árbol genealógico de la vida.'
    },
    socraticHints: {
      recordar: '¿Quién tiene menos diferencias con el ser humano en la tabla (el chimpancé con 0 diferencias)?',
      comprender: '¿Por qué menos diferencias en los aminoácidos indican un parentesco evolutivo más cercano?',
      aplicar: 'Relaciona la similitud molecular con el tiempo de divergencia del ancestro común.',
      analizar: '¿Qué opción concluye que la similitud en aminoácidos refleja cercanía filogenética y un ancestro común reciente?'
    }
  }
];
