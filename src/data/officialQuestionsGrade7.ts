// Banco Oficial ICFES Evaluar para Avanzar - Grado 7° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_7: Question[] = [
  {
    id: 701,
    grade: 7,
    questionNumber: 1,
    icfesCode: 'CN-7-01-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ecuación química y balance metabólico de la fotosíntesis',
    contextText: `La fotosíntesis es el proceso anabólico mediante el cual las células vegetales convierten energía lumínica en energía química en forma de carbohidratos. La ecuación química general balanceada del proceso es:
$$6\\text{ CO}_2 + 6\\text{ H}_2\\text{O} + \\text{Luz solar} \\xrightarrow{\\text{Clorofila}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{ O}_2$$`,
    statement: `Con base en la ecuación química, ¿cuáles son los reactivos que la planta absorbe del medio y cuáles son los productos formados?`,
    options: [
      { number: 1, letter: 'A', text: 'Reactivos: Glucosa y oxígeno; Productos: Dióxido de carbono y agua' },
      { number: 2, letter: 'B', text: 'Reactivos: Dióxido de carbono y agua; Productos: Glucosa y oxígeno gaseoso' },
      { number: 3, letter: 'C', text: 'Reactivos: Solo nitrógeno; Productos: Ácido clorhídrico' },
      { number: 4, letter: 'D', text: 'Reactivos: Oxígeno y calor; Productos: Agua y gas metano' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Identifica los reactivos y productos de la fotosíntesis e interpreta su ecuación química balanceada.',
    evidence: 'Distingue las sustancias de entrada ($CO_2$, $H_2O$) de las sustancias de salida (glucosa, $O_2$).',
    standard: 'Explico los procesos de transformación de energía en los seres vivos (fotosíntesis y respiración celular).',
    justification: 'En el lado izquierdo de la flecha de reacción se encuentran los reactivos que la planta toma del ambiente ($CO_2$ del aire y $H_2O$ del suelo por las raíces), y a la derecha los productos generados (glucosa como alimento y oxígeno liberado).',
    invalidOptionsReasoning: {
      A: 'Describe la respiración celular inversa, no la fotosíntesis.',
      C: 'La fotosíntesis no utiliza nitrógeno elemental gaseoso como reactivo primario para fabricar glucosa.',
      D: 'El oxígeno no es el reactivo que ingresa a la fotosíntesis sino un producto excretado.'
    },
    socraticHints: {
      recordar: '¿Qué toman las hojas del aire y qué absorben las raíces del suelo?',
      comprender: '¿Cuál es la sustancia dulce (carbohidrato) que fabrica la planta y qué gas útil para nosotros expulsa?',
      aplicar: 'Ubica en la ecuación los compuestos que están antes y después de la flecha.',
      analizar: '¿Qué opción coincide con reactivos ($CO_2 + H_2O$) y productos (glucosa + $O_2$)?'
    }
  },
  {
    id: 702,
    grade: 7,
    questionNumber: 2,
    icfesCode: 'CN-7-02-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Respiración celular aerobia vs Fermentación anaerobia en levaduras',
    contextText: `Un grupo de estudiantes coloca levadura de panadería (*Saccharomyces cerevisiae*) en dos botellas con agua tibia y azúcar:
- Botella 1 (Aerobia): Abierta al aire con oxígeno. Las levaduras producen agua, abundante dióxido de carbono ($CO_2$) y 36 moléculas de ATP por cada molécula de glucosa.
- Botella 2 (Anaerobia): Sellada herméticamente sin oxígeno. Las levaduras realizan fermentación alcohólica produciendo alcohol etílico (etanol), $CO_2$ y solo 2 moléculas de ATP por cada glucosa.`,
    statement: `¿Cuál es la principal ventaja biológica de la respiración celular aerobia frente a la fermentación anaerobia en términos energéticos?`,
    options: [
      { number: 1, letter: 'A', text: 'La respiración aerobia produce mucho más ATP (energía útil) por cada molécula de glucosa degradada' },
      { number: 2, letter: 'B', text: 'La fermentación anaerobia destruye el azúcar sin generar nada de energía' },
      { number: 3, letter: 'C', text: 'La fermentación produce oxígeno para la atmósfera' },
      { number: 4, letter: 'D', text: 'No existe ninguna diferencia en el rendimiento de ATP' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Compara el rendimiento energético de la respiración aerobia frente a las vías anaerobias de fermentación.',
    evidence: 'Explica por qué la degradación completa de la glucosa en presencia de oxígeno produce mayor cantidad de ATP.',
    standard: 'Comparo las vías metabólicas de obtención de energía en condiciones aerobias y anaerobias.',
    justification: 'La respiración celular aerobia oxida completamente la glucosa en la mitocondria (ciclo de Krebs y fosforilación oxidativa) generando entre 36 y 38 ATP por glucosa, mientras que la fermentación anaerobia solo genera 2 ATP por la glucólisis inicial.',
    invalidOptionsReasoning: {
      B: 'La fermentación sí produce una pequeña cantidad de energía (2 ATP).',
      C: 'La fermentación produce alcohol etílico y $CO_2$, no produce oxígeno.',
      D: 'Existe una gran diferencia energética (36 ATP frente a 2 ATP).'
    },
    socraticHints: {
      recordar: '¿Cuántos ATP se producen con oxígeno en la Botella 1 y cuántos sin oxígeno en la Botella 2?',
      comprender: '¿Qué es el ATP para una célula (la moneda de energía metabólica)?',
      aplicar: 'Compara 36 moléculas de energía frente a solo 2 moléculas de energía.',
      analizar: '¿Qué opción expresa con precisión la gran superioridad energética de la vía aerobia?'
    }
  },
  {
    id: 703,
    grade: 7,
    questionNumber: 3,
    icfesCode: 'CN-7-03-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Sistema excretor humano y función del nefrón',
    contextText: `Los riñones humanos contienen más de un millón de unidades microscópicas funcionales llamadas nefronas. Cada nefrona realiza tres procesos sucesivos sobre la sangre:
1. Filtración glomerular: El plasma sanguíneo a alta presión pasa al glomérulo filtrando agua, sales, glucosa, aminoácidos y urea, pero reteniendo células sanguíneas y proteínas grandes.
2. Reabsorción tubular: El túbulo renal recupera hacia los capilares casi el 99% del agua, toda la glucosa y los iones necesarios.
3. Secreción tubular y excreción: Los desechos nitrogenados tóxicos (urea, ácido úrico y exceso de sales) forman la orina definitiva.`,
    statement: `Si en un examen de laboratorio se detecta glucosa y proteínas en la orina de un paciente, ¿qué etapa o estructura del sistema excretor está fallando?`,
    options: [
      { number: 1, letter: 'A', text: 'El diafragma pulmonar' },
      { number: 2, letter: 'B', text: 'La barrera de filtración glomerular o los mecanismos de reabsorción tubular en las nefronas del riñón' },
      { number: 3, letter: 'C', text: 'La producción de bilis en la vesícula biliar' },
      { number: 4, letter: 'D', text: 'El peristaltismo del esófago' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el funcionamiento del sistema excretor y la función de la nefrona en la filtración y regulación osmótica.',
    evidence: 'Relaciona la presencia anormal de solutos en la orina con alteraciones en los procesos de filtración y reabsorción renal.',
    standard: 'Explico la función del sistema renal en el mantenimiento de la homeostasis corporal.',
    justification: 'En condiciones fisiológicas sanas, las proteínas plasmáticas no atraviesan el glomérulo por su tamaño y carga, y la glucosa filtrada se reabsorbe al 100% en el túbulo contorneado proximal. Su aparición en la orina indica daño en la membrana glomerular o saturación de los transportadores tubulares de reabsorción.',
    invalidOptionsReasoning: {
      A: 'El diafragma es un músculo respiratorio.',
      C: 'La bilis es una secreción digestiva producida en el hígado.',
      D: 'El esófago pertenece al tubo digestivo alto.'
    },
    socraticHints: {
      recordar: '¿En qué órgano del cuerpo se produce la orina y cómo se llaman sus unidades de filtrado?',
      comprender: '¿Normalmente el cuerpo deja perder nutrientes valiosos como proteínas y azúcar en la orina?',
      aplicar: 'Relaciona el problema con la falla de filtración o reabsorción en el riñón.',
      analizar: '¿Qué opción señala con precisión anatómica la falla en las nefronas renales?'
    }
  },
  {
    id: 704,
    grade: 7,
    questionNumber: 4,
    icfesCode: 'CN-7-04-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estructura atómica: Número atómico (Z) y Número de masa (A)',
    contextText: `Un ión de sodio ($^{23}_{11}\\text{Na}^+$) tiene un número atómico $Z = 11$, una masa atómica $A = 23$ y una carga neta positiva de $+1$ debido a la pérdida de un electrón de valencia.`,
    statement: `¿Cuántos protones, neutrones y electrones tiene este catión de sodio?`,
    options: [
      { number: 1, letter: 'A', text: '11 protones, 12 neutrones y 10 electrones' },
      { number: 2, letter: 'B', text: '11 protones, 23 neutrones y 11 electrones' },
      { number: 3, letter: 'C', text: '12 protones, 11 neutrones y 12 electrones' },
      { number: 4, letter: 'D', text: '10 protones, 12 neutrones y 11 electrones' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula el número de protones, neutrones y electrones en especies atómicas e iónicas a partir de Z, A y la carga eléctrica.',
    evidence: 'Reconoce que un catión $+1$ ha perdido un electrón respecto al número atómico $Z$.',
    standard: 'Explico la formación de iones a partir de la pérdida o ganancia de electrones.',
    justification: 'El número atómico $Z = 11$ determina 11 protones. Los neutrones son $n^0 = A - Z = 23 - 11 = 12$ neutrones. Al tener carga $+1$, el átomo perdió 1 electrón: $e^- = 11 - 1 = 10$ electrones.',
    invalidOptionsReasoning: {
      B: '23 es el número de masa total, no el número de neutrones; además 11 electrones correspondería al átomo neutro.',
      C: 'El sodio siempre tiene $Z = 11$ protones, no 12.',
      D: 'El número de protones no cambia al ionizarse el átomo.'
    },
    socraticHints: {
      recordar: '¿Cuántos protones tiene el sodio si $Z = 11$?',
      comprender: '¿Cómo calculas los neutrones con la fórmula $A - Z$ ($23 - 11$)?',
      aplicar: 'Si tiene carga positiva $+1$, ¿ganó o perdió un electrón?',
      analizar: '¿Qué opción contiene exactamente: 11 protones, 12 neutrones y 10 electrones?'
    }
  },
  {
    id: 705,
    grade: 7,
    questionNumber: 5,
    icfesCode: 'CN-7-05-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Movimiento Rectilíneo Uniforme (MRU): Gráfica Posición vs Tiempo',
    contextText: `Un ciclista se desplaza en línea recta por la avenida Mirolindo de Ibagué. Se registra su posición cada segundo en la siguiente tabla:
- $t = 0\\text{ s} \\to x = 0\\text{ m}$
- $t = 2\\text{ s} \\to x = 10\\text{ m}$
- $t = 4\\text{ s} \\to x = 20\\text{ m}$
- $t = 6\\text{ s} \\to x = 30\\text{ m}$
- $t = 8\\text{ s} \\to x = 40\\text{ m}$`,
    statement: `¿Cuál es el valor de la velocidad del ciclista y qué tipo de movimiento describe?`,
    options: [
      { number: 1, letter: 'A', text: 'Velocidad variable con aceleración de $10\\text{ m/s}^2$' },
      { number: 2, letter: 'B', text: 'Velocidad constante de $5\\text{ m/s}$, describiendo un Movimiento Rectilíneo Uniforme (MRU)' },
      { number: 3, letter: 'C', text: 'Velocidad de $0\\text{ m/s}$ (el ciclista está en reposo)' },
      { number: 4, letter: 'D', text: 'Velocidad constante de $40\\text{ m/s}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Calcula la velocidad constante en un Movimiento Rectilíneo Uniforme a partir de datos de posición y tiempo.',
    evidence: 'Aplica la fórmula $v = \\Delta x / \\Delta t$ y reconoce la proporcionalidad directa en gráficas lineales de posición-tiempo.',
    standard: 'Describo el movimiento de un cuerpo en términos de posición, tiempo, velocidad y aceleración.',
    justification: 'La velocidad se calcula como la razón de cambio de la posición respecto al tiempo: $v = \\frac{x_2 - x_1}{t_2 - t_1} = \\frac{10\\text{ m} - 0\\text{ m}}{2\\text{ s} - 0\\text{ s}} = 5\\text{ m/s}$. Como recorre distancias iguales (10 m) en intervalos de tiempo iguales (2 s), su velocidad es constante y su aceleración es cero.',
    invalidOptionsReasoning: {
      A: 'La velocidad no varía; la gráfica posición-tiempo es una recta perfecta.',
      C: 'La posición cambia continuamente con el tiempo, por lo que no está en reposo.',
      D: '40 m es la distancia total a los 8 segundos, no la velocidad instantánea.'
    },
    socraticHints: {
      recordar: '¿Cuál es la fórmula para calcular la velocidad ($v = \\text{distancia} / \\text{tiempo}$)?',
      comprender: 'Divide $10\\text{ m}$ entre $2\\text{ s}$, o $20\\text{ m}$ entre $4\\text{ s}$. ¿Qué valor obtienes siempre?',
      aplicar: 'Si la velocidad no cambia en ningún momento, ¿cómo se llama este movimiento?',
      analizar: '¿Qué opción afirma la velocidad de $5\\text{ m/s}$ y el MRU?'
    }
  },
  {
    id: 706,
    grade: 7,
    questionNumber: 6,
    icfesCode: 'CN-7-06-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Pirámides ecológicas y la regla del 10% en el flujo de energía',
    contextText: `En una pirámide de energía de un ecosistema terrestre:
- Nivel 1 (Productores - Plantas): Almacenan $10.000\\text{ kcal}$ de energía química proveniente de la fotosíntesis.
- Nivel 2 (Herbívoros - Consumidores primarios): Obtienen $1.000\\text{ kcal}$.
- Nivel 3 (Carnívoros primarios - Consumidores secundarios): Obtienen $100\\text{ kcal}$.
- Nivel 4 (Superdepredadores - Consumidores terciarios): Obtienen $10\\text{ kcal}$.`,
    statement: `¿Por qué disminuye drásticamente la cantidad de energía disponible al ascender de un nivel trófico al siguiente?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque las plantas destruyen la energía antes de ser comidas' },
      { number: 2, letter: 'B', text: 'Porque aproximadamente el 90% de la energía se disipa en forma de calor metabólico, respiración y desechos no asimilados' },
      { number: 3, letter: 'C', text: 'Porque los carnívoros no necesitan energía para vivir' },
      { number: 4, letter: 'D', text: 'Porque la energía se transforma en agua pura' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el flujo unidireccional de energía en los ecosistemas y la ley del diezmo ecológico (regla del 10%).',
    evidence: 'Justifica la pérdida de energía en forma de calor por la Segunda Ley de la Termodinámica.',
    standard: 'Explico el flujo de materia y energía en las redes tróficas y pirámides ecológicas.',
    justification: 'En cada transferencia trófica, la gran mayoría de la energía consumida (~90%) es utilizada por los organismos en su propio metabolismo (respiración celular, movimiento, mantenimiento) y se disipa al entorno en forma de calor no recuperable, transfiriéndose solo un ~10% a la biomasa del siguiente nivel.',
    invalidOptionsReasoning: {
      A: 'La energía no se destruye sino que se disipa como calor.',
      C: 'Los carnívoros tienen elevadísimos requerimientos energéticos.',
      D: 'La energía no es materia que se convierta químicamente en agua pura.'
    },
    socraticHints: {
      recordar: '¿Cuánta energía se transfiere de un nivel trófico al siguiente según la regla del 10%?',
      comprender: '¿Qué hacen los animales con la mayor parte de la energía que comen (moverse, respirar, calor corporal)?',
      aplicar: 'Piensa en por qué los depredadores en la cima de la pirámide son menos numerosos que los herbívoros.',
      analizar: '¿Qué opción explica la pérdida del 90% en forma de calor metabólico y respiración?'
    }
  },
  {
    id: 707,
    grade: 7,
    questionNumber: 7,
    icfesCode: 'CN-7-07-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Enlaces químicos: Transferencia vs Compartición de electrones',
    contextText: `Se comparan dos compuestos químicos:
- Compuesto 1 ($NaCl$ - Cloruro de sodio): El sodio ($Na$, metal electropositivo) transfiere completamente su único electrón de valencia al átomo de cloro ($Cl$, no metal electronegativo), formándose iones $Na^+$ y $Cl^-$ unidos por fuertes atracciones electrostáticas.
- Compuesto 2 ($CH_4$ - Gas Metano): El átomo de carbono comparte pares de electrones de valencia con cuatro átomos de hidrógeno formando enlaces estables.`,
    statement: `¿Qué tipo de enlace químico predomina respectivamente en el $NaCl$ y en el $CH_4$?`,
    options: [
      { number: 1, letter: 'A', text: 'En el $NaCl$ enlace covalente; en el $CH_4$ enlace iónico' },
      { number: 2, letter: 'B', text: 'En el $NaCl$ enlace iónico; en el $CH_4$ enlace covalente' },
      { number: 3, letter: 'C', text: 'Ambos compuestos poseen enlace metálico' },
      { number: 4, letter: 'D', text: 'Ambos compuestos se unen solo por puentes de hidrógeno' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Distingue entre enlace iónico (transferencia de electrones) y enlace covalente (compartición de electrones).',
    evidence: 'Clasifica enlaces en sales y moléculas orgánicas con base en el mecanismo de enlace.',
    standard: 'Explico cómo se forman los enlaces químicos entre los átomos.',
    justification: 'El enlace iónico se produce por transferencia completa de electrones entre un metal y un no metal con gran diferencia de electronegatividad ($NaCl$). El enlace covalente se produce por la compartición mutua de pares de electrones entre no metales ($CH_4$).',
    invalidOptionsReasoning: {
      A: 'Invierte los tipos de enlace fundamentales.',
      C: 'Ninguno de los dos es un metal puro para presentar enlace metálico.',
      D: 'El metano y la sal sólida no se estructuran por puentes de hidrógeno primarios.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama el enlace donde hay transferencia de electrones y formación de iones?',
      comprender: '¿Cómo se llama el enlace donde los átomos "comparten" electrones para completar su octeto?',
      aplicar: 'Asocia: $NaCl$ = Iónico; $CH_4$ = Covalente.',
      analizar: '¿Qué opción empareja correctamente $NaCl$ como iónico y $CH_4$ como covalente?'
    }
  },
  {
    id: 708,
    grade: 7,
    questionNumber: 8,
    icfesCode: 'CN-7-08-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estructura y transmisión del impulso nervioso: Sinapsis química',
    contextText: `En el sistema nervioso, la información viaja como un potencial de acción eléctrico a lo largo del axón de la neurona presináptica. Al llegar al botón terminal del axón, este estímulo provoca la liberación de moléculas químicas llamadas neurotransmisores (como la acetilcolina o dopamina) hacia el espacio o hendidura sináptica.`,
    statement: `¿Qué ocurre cuando los neurotransmisores liberados se unen a los receptores específicos de la membrana postsináptica?`,
    options: [
      { number: 1, letter: 'A', text: 'Se detiene para siempre la función del cerebro' },
      { number: 2, letter: 'B', text: 'Se abren canales iónicos que generan una nueva señal eléctrica en la neurona receptora o una respuesta en la célula efectora' },
      { number: 3, letter: 'C', text: 'Los neurotransmisores se transforman en hueso sólido' },
      { number: 4, letter: 'D', text: 'Se destruye la neurona postsináptica de manera inmediata' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Describe el mecanismo de transmisión sináptica química entre neuronas y células efectoras.',
    evidence: 'Explica el papel de los neurotransmisores y receptores de membrana en la continuidad del impulso nervioso.',
    standard: 'Explico la estructura del sistema nervioso y su funcionamiento en la coordinación de respuestas corporales.',
    justification: 'La unión del neurotransmisor con su receptor de membrana postsináptica abre canales iónicos controlados por ligando (como canales de $Na^+$ o $K^+$), despolarizando o hiperpolarizando la membrana para propagar el impulso o modular la respuesta.',
    invalidOptionsReasoning: {
      A: 'La sinapsis es el mecanismo normal de comunicación, no detiene el cerebro.',
      C: 'Los neurotransmisores son moléculas bioquímicas solubles, no tejido óseo.',
      D: 'La sinapsis no destruye las células neuronales.'
    },
    socraticHints: {
      recordar: '¿Cómo se comunican dos neuronas separadas por un pequeño espacio?',
      comprender: '¿Qué le pasa a la segunda neurona cuando recibe el mensaje químico del neurotransmisor?',
      aplicar: 'Piensa en la apertura de compuertas (canales iónicos) que encienden la siguiente señal eléctrica.',
      analizar: '¿Qué opción describe la apertura de canales iónicos y la generación de la nueva señal?'
    }
  },
  {
    id: 709,
    grade: 7,
    questionNumber: 9,
    icfesCode: 'CN-7-09-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Presión hidrostática y principio fundamental de la hidrostática',
    contextText: `Un buzo se sumerge en una represa en el departamento del Tolima. La presión hidrostática ($P$) que ejerce el agua sobre el cuerpo del buzo se rige por la ecuación:
$$P = \\rho \\cdot g \\cdot h$$
donde $\\rho$ es la densidad del agua, $g$ es la aceleración de la gravedad y $h$ es la profundidad a la que se encuentra el buzo.`,
    statement: `¿Qué le sucede a la presión hidrostática que soporta el buzo a medida que desciende desde los 2 metros hasta los 20 metros de profundidad?`,
    options: [
      { number: 1, letter: 'A', text: 'La presión disminuye hasta llegar a cero' },
      { number: 2, letter: 'B', text: 'La presión aumenta de manera directamente proporcional a la profundidad' },
      { number: 3, letter: 'C', text: 'La presión permanece exactamente igual porque la densidad del agua no cambia' },
      { number: 4, letter: 'D', text: 'La gravedad deja de actuar sobre el buzo' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica el principio fundamental de la hidrostática para explicar la variación de la presión con la profundidad.',
    evidence: 'Relaciona matemáticamente el aumento lineal de la presión con el incremento de la columna de líquido.',
    standard: 'Explico las propiedades de los fluidos en reposo y en movimiento (presión hidrostática y flotación).',
    justification: 'De acuerdo con la ecuación fundamental $P = \\rho g h$, la presión hidrostática es directamente proporcional a la profundidad ($h$). A mayor profundidad, mayor es el peso de la columna de agua situada sobre el buzo, por lo que a 20 metros la presión será 10 veces mayor que a 2 metros.',
    invalidOptionsReasoning: {
      A: 'La presión aumenta con la profundidad, nunca disminuye al bajar.',
      C: 'Aunque la densidad del agua sea casi constante, el factor $h$ se multiplica por 10 aumentando la presión total.',
      D: 'La gravedad sigue actuando constantemente en todo el planeta.'
    },
    socraticHints: {
      recordar: '¿Sientes más presión en los oídos cuando te sumerges más hondo en una piscina?',
      comprender: '¿Por qué hay más peso de agua encima de ti a 20 metros que a 2 metros?',
      aplicar: 'Mira la fórmula $P = \\rho \\cdot g \\cdot h$: si $h$ sube, ¿qué le pasa a $P$?',
      analizar: '¿Qué opción expresa el aumento directamente proporcional con la profundidad?'
    }
  },
  {
    id: 710,
    grade: 7,
    questionNumber: 10,
    icfesCode: 'CN-7-10-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Bioacumulación y biomagnificación del mercurio por minería',
    contextText: `En algunas cuencas fluviales colombianas, la minería ilegal vierte mercurio ($Hg$) líquido para amalgamar oro. Las bacterias anaerobias del sedimento transforman el mercurio inorgánico en metilmercurio ($CH_3Hg^+$), un compuesto altamente tóxico y soluble en grasas:
Fitoplancton ($0.05\\text{ ppm}$) → Zooplancton ($0.2\\text{ ppm}$) → Peces pequeños ($1.5\\text{ ppm}$) → Grandes peces carnívoros como el bagre ($12\\text{ ppm}$) → Ser humano que consume pescado.`,
    statement: `¿Cómo se denomina este fenómeno ecológico por el cual la concentración de una sustancia tóxica no biodegradable se incrementa progresivamente en los niveles tróficos superiores?`,
    options: [
      { number: 1, letter: 'A', text: 'Eutrofización acelerada' },
      { number: 2, letter: 'B', text: 'Biomagnificación (o bioamplificación trófica)' },
      { number: 3, letter: 'C', text: 'Fotosíntesis secundaria' },
      { number: 4, letter: 'D', text: 'Sucesión ecológica primaria' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Explica los procesos de bioacumulación y biomagnificación de contaminantes persistentes en cadenas alimentarias.',
    evidence: 'Identifica los riesgos toxicológicos para la salud humana del consumo de grandes depredadores acuáticos contaminados.',
    standard: 'Evalúo el impacto de la contaminación química industrial y minera en la salud y los ecosistemas.',
    justification: 'La biomagnificación ocurre cuando un contaminante persistente, lipofílico y no biodegradable (como el metilmercurio o los pesticidas organoclorados) es ingerido y almacenado en los tejidos, aumentando su concentración exponencialmente en cada eslabón sucesivo de la cadena trófica.',
    invalidOptionsReasoning: {
      A: 'La eutrofización es el exceso de nutrientes (nitrógeno/fósforo) que causa proliferación de algas.',
      C: 'La fotosíntesis es un proceso anabólico vegetal con luz.',
      D: 'La sucesión ecológica es el cambio gradual de especies en un ecosistema a través del tiempo.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a la concentración del mercurio en la tabla (0.05 → 0.2 → 1.5 → 12 ppm)?',
      comprender: '¿Cómo se llama el proceso cuando un veneno se va acumulando y multiplicando a lo largo de la cadena alimenticia?',
      aplicar: 'Distingue entre el término biomagnificación y eutrofización.',
      analizar: '¿Qué opción define con rigor el concepto de biomagnificación trófica?'
    }
  },
  {
    id: 711,
    grade: 7,
    questionNumber: 11,
    icfesCode: 'CN-7-11-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'El ciclo del nitrógeno: Fijación biológica y desnitrificación',
    contextText: `El nitrógeno gaseoso ($N_2$) conforma el 78% del aire que respiramos, pero las plantas no pueden absorberlo directamente en forma molecular. Requieren la intervención de bacterias fijadoras de nitrógeno (*Rhizobium*) que viven en simbiosis en los nódulos de las raíces de plantas leguminosas (como el fríjol y la arveja) para transformarlo en amonio ($NH_4^+$) y nitratos ($NO_3^-$).`,
    statement: `¿Cuál es el beneficio de alternar cultivos tradicionales con leguminosas (rotación de cultivos) en los suelos agrícolas del Tolima?`,
    options: [
      { number: 1, letter: 'A', text: 'Esterilizar el suelo eliminando todos los microorganismos' },
      { number: 2, letter: 'B', text: 'Enriquecer el suelo de manera natural con compuestos nitrogenados asimilables, mejorando su fertilidad sin exceso de fertilizantes sintéticos' },
      { number: 3, letter: 'C', text: 'Secar los acuíferos subterráneos' },
      { number: 4, letter: 'D', text: 'Impedir que las plantas realicen fotosíntesis' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Reconoce la importancia biológica de las bacterias fijadoras de nitrógeno y su aplicación en la agricultura sostenible.',
    evidence: 'Explica el mecanismo de fertilización natural por rotación con leguminosas simbióticas.',
    standard: 'Reconozco los ciclos biogeoquímicos y su importancia en la sostenibilidad agrícola.',
    justification: 'Las bacterias simbióticas de las leguminosas fijan el nitrógeno atmosférico convirtiéndolo en nitratos asimilables para las plantas, reduciendo la necesidad de aplicar abonos químicos nitrogenados costosos que contaminan las fuentes de agua.',
    invalidOptionsReasoning: {
      A: 'La rotación fomenta una microbiota edáfica benéfica y diversa, no la esterilización.',
      C: 'Las leguminosas mejoran la estructura y retención del suelo.',
      D: 'El nitrógeno es esencial para la síntesis de clorofila y proteínas en la fotosíntesis.'
    },
    socraticHints: {
      recordar: '¿Qué nutriente vital fijan las bacterias que viven en las raíces del fríjol?',
      comprender: '¿Por qué los agricultores siembran leguminosas para "descansar y abonar" la tierra?',
      aplicar: 'Relaciona la fijación de nitrógeno con el enriquecimiento natural del suelo.',
      analizar: '¿Qué opción argumenta el beneficio agronómico y ecológico de los nitratos asimilables?'
    }
  },
  {
    id: 712,
    grade: 7,
    questionNumber: 12,
    icfesCode: 'CN-7-12-EF',
    hasDiagram: true,
    diagramType: 'bar_chart',
    title: 'Calor específico y capacidad térmica de las sustancias',
    contextText: `El calor específico ($c$) es la cantidad de calor necesaria para elevar en 1 °C la temperatura de 1 gramo de una sustancia. Se comparan dos sustancias:
- Agua líquida: $c = 1.00\\text{ cal/g}\\cdot^\\circ\\text{C}$ (muy alto).
- Arena seca (sílice): $c = 0.20\\text{ cal/g}\\cdot^\\circ\\text{C}$ (bajo).

A dos muestras de igual masa ($100\\text{ g}$) de agua y de arena a 20 °C se les suministra exactamente la misma cantidad de calor ($500\\text{ cal}$).`,
    statement: `¿Cuál de las dos sustancias experimentará un mayor aumento de temperatura?`,
    options: [
      { number: 1, letter: 'A', text: 'El agua líquida' },
      { number: 2, letter: 'B', text: 'La arena seca, porque tiene un calor específico cinco veces menor que el agua' },
      { number: 3, letter: 'C', text: 'Ambas alcanzarán exactamente la misma temperatura final' },
      { number: 4, letter: 'D', text: 'Ninguna cambiará su temperatura' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Relaciona el calor específico con la rapidez con la que una sustancia aumenta o disminuye su temperatura.',
    evidence: 'Aplica la ecuación $Q = m c \\Delta T \\Rightarrow \\Delta T = Q / (m c)$ demostrando la relación inversa entre $\\Delta T$ y $c$.',
    standard: 'Explico los fenómenos térmicos a partir de la capacidad calorífica y el calor específico de las sustancias.',
    justification: 'De acuerdo con $\\Delta T = \\frac{Q}{m \\cdot c}$, a menor calor específico ($c$), mayor es la elevación de temperatura ($\Delta T$). Para la arena: $\\Delta T = 500 / (100 \\times 0.20) = 25\\text{ }^\\circ\\text{C}$ (llegando a 45 °C). Para el agua: $\\Delta T = 500 / (100 \\times 1.0) = 5\\text{ }^\\circ\\text{C}$ (llegando a 25 °C).',
    invalidOptionsReasoning: {
      A: 'El agua requiere 5 veces más calor para calentarse debido a su alto calor específico.',
      C: 'Tienen calores específicos muy distintos, por lo que su cambio térmico no puede ser igual.',
      D: 'Al recibir 500 cal de energía térmica ambas sustancias aumentan su temperatura.'
    },
    socraticHints: {
      recordar: '¿Por qué la arena de la playa al mediodía quema los pies mientras el agua del mar sigue fresca?',
      comprender: '¿Qué significa que una sustancia tenga bajo calor específico (se calienta y enfría muy rápido)?',
      aplicar: 'Calcula o compara las divisiones: $\\Delta T = Q / (m \\cdot c)$.',
      analizar: '¿Qué opción señala que la arena se calienta más por tener un calor específico menor?'
    }
  },
  {
    id: 713,
    grade: 7,
    questionNumber: 13,
    icfesCode: 'CN-7-13-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cambios químicos vs Cambios físicos de la materia',
    contextText: `En el laboratorio se realizan cuatro procedimientos:
1. Romper un trozo de tiza sólida en polvo fino.
2. Encender un fósforo de madera que arde formando cenizas, humo y dióxido de carbono.
3. Derretir un cubo de hielo en un vaso de vidrio.
4. Dejar un clavo de hierro húmedo a la intemperie hasta que se cubre de una capa rojiza de óxido de hierro ($Fe_2O_3$).`,
    statement: `¿Cuáles de los procedimientos anteriores corresponden a cambios químicos?`,
    options: [
      { number: 1, letter: 'A', text: 'Solo el 1 y el 3' },
      { number: 2, letter: 'B', text: 'Solo el 2 y el 4' },
      { number: 3, letter: 'C', text: 'Solo el 1 y el 2' },
      { number: 4, letter: 'D', text: 'Los cuatro son cambios puramente físicos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Diferencia cambios físicos (sin cambio en la identidad química) de cambios químicos (con formación de nuevas sustancias).',
    evidence: 'Clasifica combustiones y oxidaciones como transformaciones químicas.',
    standard: 'Identifico cambios químicos en la vida cotidiana y en el laboratorio.',
    justification: 'En los cambios químicos se rompen y forman enlaces produciendo nuevas sustancias con propiedades diferentes (la combustión de la madera en 2 y la oxidación del hierro en 4). Romper la tiza (1) y fundir hielo (3) son cambios físicos donde la composición molecular sigue siendo la misma.',
    invalidOptionsReasoning: {
      A: 'Romper tiza y fundir hielo son cambios físicos de forma y estado.',
      C: 'Romper tiza no altera la fórmula del carbonato de calcio.',
      D: 'La combustión y la oxidación son reacciones químicas con reorganización atómica.'
    },
    socraticHints: {
      recordar: '¿Cuál es la diferencia entre un cambio de forma/estado físico y una reacción donde se crean sustancias nuevas?',
      comprender: '¿Sigue siendo agua el hielo cuando se derrite? ¿Sigue siendo madera un fósforo después de quemarse?',
      aplicar: 'Identifica los dos eventos donde hubo combustión y oxidación.',
      analizar: '¿Qué opción agrupa exclusivamente los procedimientos 2 y 4?'
    }
  },
  {
    id: 714,
    grade: 7,
    questionNumber: 14,
    icfesCode: 'CN-7-14-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Microorganismos patógenos vs Microorganismos benéficos',
    contextText: `Las bacterias son microorganismos procariotas con una enorme diversidad de roles:
- Rol 1: Bacterias ácido-lácticas (*Lactobacillus bulgaricus*) fermentan la lactosa de la leche para producir yogur y kumis, y colonizan la microbiota intestinal protegiendo contra infecciones.
- Rol 2: Bacterias como *Vibrio cholerae* producen toxinas en el intestino humano que provocan deshidratación severa por diarrea aguda.`,
    statement: `¿Qué conclusión se deduce respecto al papel de las bacterias en la salud y la industria?`,
    options: [
      { number: 1, letter: 'A', text: 'Todas las bacterias existentes son agentes mortales que deben ser erradicadas de la faz de la Tierra' },
      { number: 2, letter: 'B', text: 'Existen bacterias patógenas que causan enfermedades, pero muchas otras son beneficiosas y fundamentales para la biotecnología de alimentos y la salud humana' },
      { number: 3, letter: 'C', text: 'Las bacterias no tienen ADN' },
      { number: 4, letter: 'D', text: 'Los antibióticos se usan para alimentar a las bacterias patógenas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Reconoce la dualidad del rol bacteriano: microorganismos patógenos causantes de patologías y cepas benéficas en biotecnología y homeostasis.',
    evidence: 'Valora la microbiota y el uso industrial de bacterias lácticas.',
    standard: 'Reconozco la importancia de los microorganismos en la salud, la industria y el ambiente.',
    justification: 'Aunque una fracción de especies bacterianas son patógenas y transmiten enfermedades infecciosas, la inmensa mayoría de las bacterias cumplen funciones ecológicas insustituibles (descomposición, ciclo del nitrógeno) y aplicaciones industriales (fermentación láctica, probióticos, antibióticos y biocombustibles).',
    invalidOptionsReasoning: {
      A: 'Sin bacterias la vida en la Tierra colapsaría en días por detención de los ciclos de nutrientes.',
      C: 'Todas las bacterias poseen material genético de ADN.',
      D: 'Los antibióticos destruyen o inhiben el crecimiento bacteriano, no las alimentan.'
    },
    socraticHints: {
      recordar: '¿Cómo se elabora el yogur y qué bacterias viven en nuestro intestino protegiéndonos?',
      comprender: '¿Son todas las bacterias malas o muchas de ellas son indispensables para la vida y los alimentos?',
      aplicar: 'Evalúa la afirmación frente al rol de los lactobacilos.',
      analizar: '¿Qué opción expresa de manera equilibrada el papel patógeno y benéfico de las bacterias?'
    }
  },
  {
    id: 715,
    grade: 7,
    questionNumber: 15,
    icfesCode: 'CN-7-15-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Indagación: Curvas de solubilidad de sales en agua según la temperatura',
    contextText: `En el laboratorio se mide la solubilidad (gramos máximos de sal que se disuelven en 100 g de agua) del Nitrato de potasio ($KNO_3$) a diferentes temperaturas:
- A 20 °C: Se disuelven 32 g de $KNO_3$.
- A 40 °C: Se disuelven 64 g de $KNO_3$.
- A 60 °C: Se disuelven 110 g de $KNO_3$.
- A 80 °C: Se disuelven 170 g de $KNO_3$.`,
    statement: `Si se prepara una disolución agregando 100 g de $KNO_3$ en 100 g de agua a 40 °C, ¿qué se observará en el fondo del vaso?`,
    options: [
      { number: 1, letter: 'A', text: 'Se disolverá todo y quedará una solución insaturada' },
      { number: 2, letter: 'B', text: 'Se disolverán 64 g de sal y quedarán 36 g de sal sólida precipitada en el fondo como solución saturada' },
      { number: 3, letter: 'C', text: 'El agua se evaporará instantáneamente' },
      { number: 4, letter: 'D', text: 'La sal desaparecerá sin dejar rastro de masa' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Físico',
    affirmation: 'Predice la masa de soluto disuelto y precipitado a partir de datos de curvas de solubilidad y temperatura.',
    evidence: 'Calcula la cantidad de soluto no disuelto en una solución saturada restando la solubilidad máxima de la masa agregada.',
    standard: 'Interpreto datos de solubilidad para caracterizar disoluciones insaturadas, saturadas y sobresaturadas.',
    justification: 'A 40 °C, la capacidad máxima de disolución del agua para esta sal es de 64 g por cada 100 g de agua. Al agregar 100 g, el agua solo puede disolver 64 g; los $100\\text{ g} - 64\\text{ g} = 36\\text{ g}$ restantes no pueden disolverse y se van al fondo como precipitado sólido.',
    invalidOptionsReasoning: {
      A: 'A 40 °C no caben 100 g de sal disuelta; el límite es 64 g.',
      C: 'A 40 °C el agua no entra en ebullición.',
      D: 'La masa se conserva y la sal que no cupo en la disolución se deposita en el fondo.'
    },
    socraticHints: {
      recordar: '¿Cuántos gramos de sal caben como máximo en 100 g de agua a 40 °C según la tabla?',
      comprender: 'Si echas 100 g pero solo caben 64 g disueltos, ¿qué pasa con los gramos sobrantes?',
      aplicar: 'Resta: 100 g agregados menos 64 g disueltos máximos.',
      analizar: '¿Qué opción indica que se disuelven 64 g y precipitan exactamente 36 g?'
    }
  },
  {
    id: 716,
    grade: 7,
    questionNumber: 16,
    icfesCode: 'CN-7-16-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'El arco reflejo y la respuesta involuntaria rápida',
    contextText: `Cuando una persona toca accidentalmente una olla al rojo vivo, retira la mano de inmediato en una fracción de segundo antes de sentir conscientemente el dolor intenso en el cerebro. La vía neural recorrida incluye:
1. Receptor sensorial de dolor en la piel del dedo.
2. Neurona sensitiva que lleva el estímulo a la médula espinal.
3. Interneurona medular que procesa el reflejo de forma autónoma.
4. Neurona motora que envía la orden de contracción inmediata al músculo bíceps.`,
    statement: `¿Cuál es el valor adaptativo de supervivencia que tiene el arco reflejo al procesarse directamente en la médula espinal?`,
    options: [
      { number: 1, letter: 'A', text: 'Permitir que la persona analice con calma la situación durante varios minutos' },
      { number: 2, letter: 'B', text: 'Producir una respuesta motora ultrarrápida e involuntaria que protege al cuerpo minimizando el daño tisular antes de que intervenga el cerebro' },
      { number: 3, letter: 'C', text: 'Evitar que los músculos se muevan' },
      { number: 4, letter: 'D', text: 'Aumentar la temperatura de la piel' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica la función protectora del arco reflejo medular en respuestas automáticas de defensa y supervivencia.',
    evidence: 'Distingue actos reflejos involuntarios medulares de actos voluntarios corticales.',
    standard: 'Explico la coordinación nerviosa y la función de los reflejos en la protección del organismo.',
    justification: 'El arco reflejo medular constituye un circuito corto de emergencia: al cerrarse en la médula espinal sin esperar el procesamiento consciente en la corteza cerebral, ahorra milisegundos críticos evitando quemaduras graves o destrucción de tejidos.',
    invalidOptionsReasoning: {
      A: 'El análisis calmado es una función cortical lenta que causaría que el tejido se queme.',
      C: 'El reflejo activa activamente la contracción muscular para retirar la extremidad.',
      D: 'El reflejo busca alejar el cuerpo del calor, no incrementarlo.'
    },
    socraticHints: {
      recordar: '¿Pensaste de manera consciente "debo retirar el brazo" o la mano se apartó sola al instante?',
      comprender: '¿Por qué la señal va directo a la médula espinal y no espera a que el cerebro piense?',
      aplicar: 'Relaciona la velocidad de la respuesta refleja con la protección contra quemaduras graves.',
      analizar: '¿Qué opción destaca la respuesta ultrarrápida para minimizar el daño?'
    }
  },
  {
    id: 717,
    grade: 7,
    questionNumber: 17,
    icfesCode: 'CN-7-17-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Escalas de temperatura y el cero absoluto',
    contextText: `La temperatura es una medida de la energía cinética promedio de las partículas que componen un cuerpo. En la escala Kelvin (K), el cero absoluto ($0\\text{ K}$, equivalente a $-273.15\\text{ }^\\circ\\text{C}$) representa el límite térmico inferior de la naturaleza.`,
    statement: `¿Qué le ocurriría teóricamente al movimiento molecular de una sustancia si alcanzara el cero absoluto ($0\\text{ K}$)?`,
    options: [
      { number: 1, letter: 'A', text: 'Las moléculas se moverían a la velocidad de la luz' },
      { number: 2, letter: 'B', text: 'El movimiento térmico y la energía cinética de las moléculas se reducirían al mínimo estado cuántico fundamental posible' },
      { number: 3, letter: 'C', text: 'La sustancia entraría en ebullición violenta' },
      { number: 4, letter: 'D', text: 'Las moléculas se convertirían en fuego' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Relaciona la temperatura absoluta con la energía cinética molecular y comprende el significado físico del cero absoluto.',
    evidence: 'Identifica el cero absoluto como el punto de mínima energía térmica molecular.',
    standard: 'Relaciono la energía cinética de las partículas con la temperatura de un sistema.',
    justification: 'Por definición de la termodinámica, la temperatura es proporcional a la energía cinética media de las partículas. A $0\\text{ K}$ (cero absoluto), la agitación térmica cesa casi por completo y el sistema alcanza su energía mínima fundamental.',
    invalidOptionsReasoning: {
      A: 'La velocidad de la luz se alcanzaría a temperaturas energéticas infinitas, no en el cero absoluto.',
      C: 'La ebullición requiere altas temperaturas y suministro de calor.',
      D: 'El fuego es una reacción de combustión a altas temperaturas.'
    },
    socraticHints: {
      recordar: '¿Qué es la temperatura a nivel microscópico (la vibración o movimiento de los átomos)?',
      comprender: 'Si la temperatura baja hasta el valor más frío posible en el universo ($0\\text{ K}$), ¿qué le pasa a ese movimiento?',
      aplicar: 'Asocia el cero absoluto con la detención de la agitación térmica de las partículas.',
      analizar: '¿Qué opción formula el cese del movimiento térmico molecular?'
    }
  },
  {
    id: 718,
    grade: 7,
    questionNumber: 18,
    icfesCode: 'CN-7-18-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Nicho ecológico y hábitat de especies endémicas',
    contextText: `En el bosque de niebla de la cordillera Central en el Tolima coexisten dos especies de aves:
- El Loro Orejiamarillo (*Ognorhynchus icterotis*): Habita exclusivamente en las copas de las palmas de cera (*Ceroxylon quindiuense*), alimentándose de sus frutos y anidando en troncos muertos de palma.
- La Pava Andina (*Penelope montagnii*): Habita en el estrato medio y bajo del bosque consumiendo una amplia variedad de semillas y brotes en el suelo.`,
    statement: `Aunque ambas especies comparten el mismo hábitat geográfico general (el bosque de niebla), ¿por qué pueden coexistir sin eliminarse por competencia?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque una de las dos especies no se alimenta' },
      { number: 2, letter: 'B', text: 'Porque ocupan nichos ecológicos diferentes, utilizando distintos estratos del bosque y diferentes fuentes de alimento' },
      { number: 3, letter: 'C', text: 'Porque ambas especies pertenecen a la misma familia de insectos' },
      { number: 4, letter: 'D', text: 'Porque el loro orejiamarillo es un depredador carnívoro de la pava' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Distingue entre hábitat (lugar físico) y nicho ecológico (rol funcional y uso de recursos) y explica la coexistencia de especies.',
    evidence: 'Aplica el principio de exclusión competitiva y partición de nichos.',
    standard: 'Explico las relaciones entre hábitat, nicho ecológico y adaptaciones de las especies.',
    justification: 'El hábitat es el lugar físico donde viven, mientras que el nicho ecológico abarca la "profesión" o modo de vida: qué comen, a qué altura se mueven y dónde anidan. Al repartirse los recursos en diferentes alturas y dietas, se reduce la competencia directa permitiendo la coexistencia.',
    invalidOptionsReasoning: {
      A: 'Todos los seres vivos requieren alimentarse.',
      C: 'Ambos son vertebrados de la clase Aves.',
      D: 'El loro orejiamarillo es frugívoro/granívoro, no un ave rapaz.'
    },
    socraticHints: {
      recordar: '¿Cuál es la diferencia entre "dónde vives" (hábitat) y "a qué te dedicas y qué comes" (nicho)?',
      comprender: 'Si un pájaro come en las copas de las palmas y el otro en el suelo del bosque, ¿compiten por la misma comida?',
      aplicar: 'Piensa en la repartición de nichos que permite vivir juntos en paz.',
      analizar: '¿Qué opción explica la diferenciación de nichos ecológicos?'
    }
  },
  {
    id: 719,
    grade: 7,
    questionNumber: 19,
    icfesCode: 'CN-7-19-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tabla periódica: Grupos, Periodos y Electrones de valencia',
    contextText: `En la tabla periódica moderna:
- Los elementos del Grupo 1 (Alcalinos: $Li, Na, K$) poseen 1 electrón en su último nivel de energía (electrón de valencia) y tienden a cederlo fácilmente formando iones $+1$.
- Los elementos del Grupo 17 (Halógenos: $F, Cl, Br$) poseen 7 electrones de valencia y tienden a captar 1 electrón para completar su octeto estable formando iones $-1$.`,
    statement: `¿Qué propiedad comparten los elementos químicos que pertenecen al mismo grupo o columna vertical en la tabla periódica?`,
    options: [
      { number: 1, letter: 'A', text: 'Tienen exactamente el mismo número de protones y masa atómica' },
      { number: 2, letter: 'B', text: 'Poseen el mismo número de electrones de valencia y muestran comportamientos químicos similares' },
      { number: 3, letter: 'C', text: 'Tienen el mismo número de niveles de energía ocupados' },
      { number: 4, letter: 'D', text: 'Todos son gases nobles a temperatura ambiente' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Reconoce que los elementos de un mismo grupo de la tabla periódica comparten la misma configuración electrónica externa y reactividad química.',
    evidence: 'Asocia el número de grupo con la cantidad de electrones de valencia en elementos representativos.',
    standard: 'Ubico y relaciono las propiedades químicas de los elementos con su posición en la tabla periódica.',
    justification: 'Los elementos ubicados en una misma columna (grupo o familia) poseen igual número de electrones en su capa más externa (electrones de valencia), lo que determina su reactividad química, tipo de enlace y valencias análogas.',
    invalidOptionsReasoning: {
      A: 'Cada elemento tiene un número atómico ($Z$) único y distinto.',
      C: 'El número de niveles de energía corresponde a los periodos (filas horizontales), no a los grupos.',
      D: 'Solo los elementos del grupo 18 son gases nobles.'
    },
    socraticHints: {
      recordar: '¿Por qué el sodio y el potasio están en la misma columna y reaccionan de forma tan parecida con el agua?',
      comprender: '¿Qué tienen en común en su última capa de electrones los miembros de una misma columna?',
      aplicar: 'Distingue entre grupos (columnas verticales) y periodos (filas horizontales).',
      analizar: '¿Qué opción afirma la igualdad en electrones de valencia y afinidad química?'
    }
  },
  {
    id: 720,
    grade: 7,
    questionNumber: 20,
    icfesCode: 'CN-7-20-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Energía hidroeléctrica vs Impactos socioambientales en embalses',
    contextText: `Las centrales hidroeléctricas (como la represa de Betania o Prado en el Tolima) generan electricidad renovable aprovechando la energía potencial del agua almacenada en embalses. No obstante, la inundación de miles de hectáreas genera impactos como la pérdida de bosques nativos, emisión de metano ($CH_4$) por biomasa sumergida en descomposición y alteración de las rutas migratorias de peces como el bocachico.`,
    statement: `¿Cuál de las siguientes medidas tecnológicas y de manejo ambiental ayuda a mitigar el impacto sobre las poblaciones de peces migratorios?`,
    options: [
      { number: 1, letter: 'A', text: 'Construir una pared de concreto más alta sin aberturas' },
      { number: 2, letter: 'B', text: 'Instalar canales de paso o escalas para peces y programas de repoblamiento con alevinos nativos aguas arriba' },
      { number: 3, letter: 'C', text: 'Secar el río por completo durante la temporada de desove' },
      { number: 4, letter: 'D', text: 'Introducir especies invasoras depredadoras como la trucha en ríos cálidos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Propone y evalúa medidas de mitigación del impacto ambiental generado por megaproyectos energéticos.',
    evidence: 'Identifica las escalas de peces y caudales ecológicos como tecnologías de conservación biológica en represas.',
    standard: 'Analizo los efectos socioambientales de las fuentes de energía y evalúo medidas de mitigación.',
    justification: 'Las escalas o pasos para peces son estructuras de ingeniería hidráulica que permiten a las especies reófilas (como el bocachico) remontar la barrera física de la represa para alcanzar las zonas altas de desove y reproducción.',
    invalidOptionsReasoning: {
      A: 'Una pared sellada bloquea por completo la migración reproductiva.',
      C: 'Secar el río causaría la muerte inmediata de toda la fauna acuática.',
      D: 'Introducir especies exóticas invasoras agrava la extinción de peces nativos.'
    },
    socraticHints: {
      recordar: '¿Qué problema tienen los peces cuando construyen un muro gigantesco en el río?',
      comprender: '¿Cómo pueden los ingenieros y biólogos ayudar a los peces a cruzar al otro lado para poner sus huevos?',
      aplicar: 'Relaciona las escalas y canales de paso con la conectividad biológica fluvial.',
      analizar: '¿Qué opción plantea una solución tecnológica y biológica constructiva?'
    }
  }
];
