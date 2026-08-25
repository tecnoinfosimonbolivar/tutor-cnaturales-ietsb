// Banco Oficial ICFES Evaluar para Avanzar - Grado 9° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_9: Question[] = [
  {
    id: 901,
    grade: 9,
    questionNumber: 1,
    icfesCode: 'CN-9-01-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estructura del ADN y regla de apareamiento de bases nitrogenadas de Chargaff',
    contextText: `La molécula de ácido desoxirribonucleico (ADN) es una doble hélice antiparalela formada por nucleótidos. Cada nucleótido contiene un grupo fosfato, una desoxirribosa y una base nitrogenada unida por puentes de hidrógeno específicos:
- Adenina (A) se aparea siempre con Timina (T) mediante 2 puentes de hidrógeno ($A = T$).
- Citosina (C) se aparea siempre con Guanina (G) mediante 3 puentes de hidrógeno ($C \\equiv G$).

En una muestra de ADN de un organismo eucariota, se determina que el 30% de sus bases nitrogenadas corresponden a Adenina (A).`,
    statement: `De acuerdo con las reglas de Chargaff, ¿cuáles son los porcentajes exactos de Timina (T), Citosina (C) y Guanina (G) en esta muestra de ADN?`,
    options: [
      { number: 1, letter: 'A', text: 'T = 30%, C = 30%, G = 30%' },
      { number: 2, letter: 'B', text: 'T = 30%, C = 20%, G = 20%' },
      { number: 3, letter: 'C', text: 'T = 20%, C = 30%, G = 20%' },
      { number: 4, letter: 'D', text: 'T = 70%, C = 15%, G = 15%' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Aplica las reglas de Chargaff sobre la complementariedad de bases nitrogenadas en la molécula de ADN.',
    evidence: 'Calcula proporciones de bases púricas y pirimídicas sabiendo que $\%A = \%T$ y $\%C = \%G$, sumando el 100%.',
    standard: 'Explico la estructura del ADN y su papel como portador de la información genética.',
    justification: 'Por la regla de complementariedad de Chargaff: $\%T = \%A = 30\\%$. Entre Adenina y Timina suman $30\\% + 30\\% = 60\\%$. El $40\\%$ restante se divide equitativamente entre Citosina y Guanina: $\%C = 20\\%$ y $\%G = 20\\%$. La suma total es $30 + 30 + 20 + 20 = 100\\%$.',
    invalidOptionsReasoning: {
      A: 'Sumaría $120\\%$, violando la conservación matemática porcentual.',
      C: 'La Timina debe ser igual a la Adenina ($30\\%$), no $20\\%$.',
      D: 'Sumaría más de $100\\%$ y rompe la complementariedad $A = T$.'
    },
    socraticHints: {
      recordar: '¿Con qué base se une siempre la Adenina y en qué proporción ($A = T$)?',
      comprender: 'Si Adenina es $30\\%$, ¿cuánto vale la Timina?',
      aplicar: 'Resta del 100% total la suma de A + T ($100 - 60 = 40$). Divide ese 40% entre Citosina y Guanina.',
      analizar: '¿Qué opción presenta $T = 30\\%, C = 20\\%, G = 20\\%$.'
    }
  },
  {
    id: 902,
    grade: 9,
    questionNumber: 2,
    icfesCode: 'CN-9-02-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'El dogma central de la biología molecular: Transcripción y Traducción',
    contextText: `El flujo de la información genética en las células sigue tres etapas fundamentales:
1. Replicación: Síntesis de ADN a partir de ADN por la ADN polimerasa.
2. Transcripción: Síntesis de ARN mensajero (ARNm) a partir de una hebra molde de ADN en el núcleo por la ARN polimerasa (reemplazando la Timina por Uracilo).
3. Traducción: En los ribosomas del citoplasma, el código genético del ARNm se lee en tripletes de nucleótidos (codones), donde el ARN de transferencia (ARNt) transporta aminoácidos específicos para ensamblar una proteína.`,
    statement: `Si la secuencia molde de ADN es $\\text{3'-TAC-GGC-TTA-ACT-5'}$, ¿cuál será la secuencia complementaria del ARNm transcripto?`,
    options: [
      { number: 1, letter: 'A', text: "5'-ATG-CCG-AAT-TGA-3'" },
      { number: 2, letter: 'B', text: "5'-AUG-CCG-AAU-UGA-3'" },
      { number: 3, letter: 'C', text: "5'-UAC-GGC-UUA-ACU-3'" },
      { number: 4, letter: 'D', text: "5'-AUG-GGC-UUA-UCA-3'" }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Determina la secuencia de ARN mensajero transcrito a partir de una cadena molde de ADN aplicando las reglas de transcripción genética.',
    evidence: 'Reconoce la sustitución de Timina ($T$) por Uracilo ($U$) en la síntesis del ARN.',
    standard: 'Explico los procesos de transcripción y traducción en la síntesis de proteínas.',
    justification: 'Durante la transcripción: a la $T$ del ADN le corresponde $A$ en el ARN; a la $A$ le corresponde $U$ (Uracilo); a la $C$ le corresponde $G$; y a la $G$ le corresponde $C$. Por tanto: $\\text{TAC} \\to \\text{AUG}$, $\\text{GGC} \\to \\text{CCG}$, $\\text{TTA} \\to \\text{AAU}$, $\\text{ACT} \\to \\text{UGA}$.',
    invalidOptionsReasoning: {
      A: 'Contiene Timina ($T$), pero el ARN no tiene Timina sino Uracilo ($U$).',
      C: 'Es una copia idéntica del molde sin aplicar la complementariedad de bases.',
      D: 'Contiene errores de emparejamiento en los últimos codones.'
    },
    socraticHints: {
      recordar: '¿Qué base nitrogenada exclusiva tiene el ARN en lugar de la Timina?',
      comprender: '¿Cuál es la base complementaria de la Adenina en el ARN (Uracilo)?',
      aplicar: 'Convierte codón por codón: $T \\to A, A \\to U, C \\to G, G \\to C$.',
      analizar: '¿Qué opción muestra la secuencia $\\text{AUG-CCG-AAU-UGA}$?'
    }
  },
  {
    id: 903,
    grade: 9,
    questionNumber: 3,
    icfesCode: 'CN-9-03-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Selección Natural de Darwin: Resistencia bacteriana a antibióticos',
    contextText: `En una población de bacterias causantes de infecciones respiratorias, existe una variabilidad genética preexistente debida a mutaciones aleatorias: una minoría diminuta (1 de cada 10 millones) posee un gen que codifica una enzima que degrada la penicilina (betalactamasa). Cuando un paciente toma antibióticos de manera incompleta e intermitente:
- Las bacterias sensibles mueren rápidamente en los primeros días.
- Las pocas bacterias mutantes resistentes sobreviven, se reproducen exponencialmente y transmiten sus genes de resistencia a las siguientes generaciones.`,
    statement: `¿Cómo explica la Teoría de la Evolución por Selección Natural el surgimiento de cepas bacterianas "superresistentes"?`,
    options: [
      { number: 1, letter: 'A', text: 'El antibiótico le enseña conscientemente a las bacterias a volverse más fuertes' },
      { number: 2, letter: 'B', text: 'El antibiótico actúa como una presión de selección ambiental que elimina a los individuos susceptibles y selecciona a las variantes resistentes preexistentes, incrementando su frecuencia poblacional' },
      { number: 3, letter: 'C', text: 'Las bacterias deciden no morir por voluntad propia' },
      { number: 4, letter: 'D', text: 'La resistencia es un castigo divino sin base biológica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el mecanismo de selección natural como motor evolutivo aplicado a la resistencia a los antimicrobianos.',
    evidence: 'Distingue entre mutación aleatoria preexistente y selección diferencial por presión ambiental.',
    standard: 'Explico la selección natural y la adaptación de las poblaciones a los cambios en su entorno.',
    justification: 'La evolución por selección natural darwiniana requiere variabilidad genética previa, presión de selección ambiental (el antibiótico) y reproducción diferencial. Las bacterias portadoras del alelo ventajoso de resistencia sobreviven y dejan más descendientes cambiando la composición genética de la población.',
    invalidOptionsReasoning: {
      A: 'Postura lamarckiana errónea; los antibióticos no "enseñan" ni crean la mutación a voluntad.',
      C: 'Las bacterias no tienen procesos volitivos conscientes.',
      D: 'La resistencia bacteriana es un hecho biológico demostrado experimental y genéticamente.'
    },
    socraticHints: {
      recordar: '¿Quién sobrevive cuando se aplica un veneno: los que son sensibles o los que por mutación ya eran resistentes?',
      comprender: '¿Cómo se llama en la teoría de Darwin el filtro que elimina a unos y deja reproducirse a los más aptos?',
      aplicar: 'Relaciona la presión del antibiótico con la Selección Natural.',
      analizar: '¿Qué opción define la presión de selección ambiental y el aumento de variantes resistentes?'
    }
  },
  {
    id: 904,
    grade: 9,
    questionNumber: 4,
    icfesCode: 'CN-9-04-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Trabajo mecánico ($W = F \\cdot d \\cdot \\cos\\theta$) y Energía',
    contextText: `Un operario en una bodega de Ibagué empuja una caja aplicando una fuerza horizontal constante $F = 60\\text{ N}$ a lo largo de un piso plano en la misma dirección del movimiento. La caja se desplaza una distancia en línea recta de $d = 8\\text{ metros}$.`,
    statement: `De acuerdo con la definición física de Trabajo Mecánico ($W = F \\cdot d \\cdot \\cos 0^\\circ$), ¿cuál es la cantidad de trabajo realizado sobre la caja?`,
    options: [
      { number: 1, letter: 'A', text: '$7.5\\text{ Joules}$' },
      { number: 2, letter: 'B', text: '$480\\text{ Joules}$' },
      { number: 3, letter: 'C', text: '$68\\text{ Joules}$' },
      { number: 4, letter: 'D', text: '$0\\text{ Joules}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula el trabajo mecánico realizado por una fuerza constante paralela al desplazamiento.',
    evidence: 'Aplica la fórmula $W = F \\cdot d$ reconociendo que el Joule es la unidad de energía y trabajo.',
    standard: 'Relaciono los conceptos de fuerza, trabajo, potencia y energía en sistemas físicos.',
    justification: 'El trabajo mecánico es el producto escalar de la fuerza por el desplazamiento: $W = F \\cdot d \\cdot \\cos 0^\\circ = 60\\text{ N} \\times 8\\text{ m} \\times 1 = 480\\text{ N}\\cdot\\text{m} = 480\\text{ Joules}$.',
    invalidOptionsReasoning: {
      A: '$7.5\\text{ J}$ resulta de dividir $60 / 8$.',
      C: '$68\\text{ J}$ resulta de sumar $60 + 8$.',
      D: '$0\\text{ J}$ solo ocurriría si no hubiera desplazamiento o la fuerza fuera perpendicular al movimiento.'
    },
    socraticHints: {
      recordar: '¿Cuál es la fórmula para calcular el trabajo mecánico cuando la fuerza va en el mismo sentido del movimiento?',
      comprender: 'Multiplica la magnitud de la fuerza ($60\\text{ N}$) por la distancia ($8\\text{ m}$).',
      aplicar: 'Calcula: $60 \\times 8$.',
      analizar: '¿Qué opción contiene el valor exacto de $480\\text{ Joules}$?'
    }
  },
  {
    id: 905,
    grade: 9,
    questionNumber: 5,
    icfesCode: 'CN-9-05-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Potencia mecánica ($P = W / t$) y rendimiento de motores',
    contextText: `Dos grúas de construcción, Grúa Alfa y Grúa Beta, levantan una misma carga de concreto de $1.200\\text{ kg}$ hasta una altura de 20 metros, realizando ambas un trabajo mecánico idéntico de $W = 240.000\\text{ Joules}$:
- Grúa Alfa tarda $t = 12\\text{ segundos}$ en elevar la carga.
- Grúa Beta tarda $t = 60\\text{ segundos}$ en elevar la carga.`,
    statement: `¿Qué se puede afirmar con rigor científico respecto a la potencia mecánica desarrollada por ambas grúas ($P = W / t$)?`,
    options: [
      { number: 1, letter: 'A', text: 'Ambas grúas desarrollaron exactamente la misma potencia porque realizaron el mismo trabajo' },
      { number: 2, letter: 'B', text: 'La Grúa Alfa desarrolló una potencia cinco veces mayor ($20.000\\text{ Watts}$) que la Grúa Beta ($4.000\\text{ Watts}$), porque realizó el mismo trabajo en una quinta parte del tiempo' },
      { number: 3, letter: 'C', text: 'La Grúa Beta es más potente porque tardó más tiempo' },
      { number: 4, letter: 'D', text: 'Ninguna grúa consumió energía' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Compara y calcula la potencia mecánica desarrollada por sistemas mecánicos en función del tiempo empleado.',
    evidence: 'Reconoce que la potencia es inversamente proporcional al tiempo para una cantidad fija de trabajo.',
    standard: 'Distingo entre trabajo mecánico y potencia mecánica calculando su magnitud en Watts.',
    justification: 'La potencia es la rapidez con la que se realiza trabajo ($P = W/t$). Para la Grúa Alfa: $P_A = 240.000\\text{ J} / 12\\text{ s} = 20.000\\text{ W}$. Para la Grúa Beta: $P_B = 240.000\\text{ J} / 60\\text{ s} = 4.000\\text{ W}$. Alfa es 5 veces más potente.',
    invalidOptionsReasoning: {
      A: 'Confunde trabajo total con potencia (tasa temporal de transferencia de energía).',
      C: 'A mayor tiempo empleado para el mismo trabajo, menor es la potencia desarrollada.',
      D: 'Ambas grúas transformaron $240.000\\text{ J}$ de energía eléctrica en energía potencial.'
    },
    socraticHints: {
      recordar: '¿Qué es la potencia en física: hacer el trabajo más rápido o más lento?',
      comprender: 'Calcula: $240.000 / 12$ para Alfa y $240.000 / 60$ para Beta.',
      aplicar: 'Compara los resultados ($20.000\\text{ W}$ vs $4.000\\text{ W}$).',
      analizar: '¿Qué opción explica la mayor potencia de Alfa por hacer el trabajo en menor tiempo?'
    }
  },
  {
    id: 906,
    grade: 9,
    questionNumber: 6,
    icfesCode: 'CN-9-06-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ley de Coulomb y fuerza electrostática entre cargas puntuales',
    contextText: `La fuerza de atracción o repulsión electrostática entre dos cargas puntuales en el vacío viene dada por la Ley de Coulomb:
$$F = k \\cdot \\frac{|q_1 \\cdot q_2|}{r^2}$$
Dos cargas eléctricas positivas idénticas ($+q$ y $+q$) se encuentran separadas inicialmente por una distancia $r$, experimentando una fuerza de repulsión de magnitud $F$.`,
    statement: `Si la distancia entre las dos cargas se duplica ($2r$), ¿qué le ocurrirá a la magnitud de la fuerza de repulsión electrostática entre ellas?`,
    options: [
      { number: 1, letter: 'A', text: 'La fuerza se duplicará ($2F$)' },
      { number: 2, letter: 'B', text: 'La fuerza se reducirá a la cuarta parte de su valor inicial ($F/4$)' },
      { number: 3, letter: 'C', text: 'La fuerza se cuadruplicará ($4F$)' },
      { number: 4, letter: 'D', text: 'La fuerza se convertirá en fuerza de atracción' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica la ley del inverso del cuadrado de la distancia en interacciones electrostáticas.',
    evidence: 'Demuestra matemáticamente que al duplicar la distancia ($2r$), el denominador se convierte en $(2r)^2 = 4r^2$, reduciendo la fuerza a $1/4$.',
    standard: 'Explico las interacciones eléctricas entre cuerpos cargados utilizando la Ley de Coulomb.',
    justification: 'Al sustituir la nueva distancia $r\' = 2r$ en la Ley de Coulomb: $F\' = k \\frac{|q_1 q_2|}{(2r)^2} = k \\frac{|q_1 q_2|}{4 r^2} = \\frac{1}{4} F$. La fuerza disminuye inversamente con el cuadrado de la distancia.',
    invalidOptionsReasoning: {
      A: 'La distancia está en el denominador cuadrático; al alejarse la fuerza disminuye drásticamente, nunca aumenta.',
      C: 'Aumentaría a $4F$ si la distancia se redujera a la mitad ($r/2$).',
      D: 'Cargas del mismo signo siempre se repelen según la electrostática fundamental.'
    },
    socraticHints: {
      recordar: '¿Dónde está ubicada la distancia $r$ en la Ley de Coulomb: en el numerador o en el denominador al cuadrado?',
      comprender: '¿Cuánto es $(2)^2$ en el denominador?',
      aplicar: 'Si el denominador se multiplica por 4, ¿qué le pasa a la fracción entera?',
      analizar: '¿Qué opción expresa la reducción a la cuarta parte ($F/4$)?'
    }
  },
  {
    id: 907,
    grade: 9,
    questionNumber: 7,
    icfesCode: 'CN-9-07-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ley de Ohm y circuitos eléctricos: Corriente, Voltaje y Resistencia',
    contextText: `En un circuito eléctrico cerrado, una batería suministra una diferencia de potencial (voltaje) de $V = 24\\text{ Voltios}$ a un resistor de resistencia constante $R = 8\\text{ Ohmios } (\\Omega)$.`,
    statement: `De acuerdo con la Ley de Ohm ($I = V / R$), ¿cuál es la intensidad de la corriente eléctrica que circula a través del circuito?`,
    options: [
      { number: 1, letter: 'A', text: '$192\\text{ Amperios}$' },
      { number: 2, letter: 'B', text: '$3\\text{ Amperios}$' },
      { number: 3, letter: 'C', text: '$16\\text{ Amperios}$' },
      { number: 4, letter: 'D', text: '$0.33\\text{ Amperios}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la intensidad de corriente eléctrica en circuitos simples aplicando la Ley de Ohm.',
    evidence: 'Resuelve $I = V / R$ utilizando unidades del Sistema Internacional (Amperios).',
    standard: 'Explico el funcionamiento de circuitos eléctricos elementales a partir de la Ley de Ohm.',
    justification: 'Aplicando la Ley de Ohm: $I = \\frac{V}{R} = \\frac{24\\text{ V}}{8\\text{ }\\Omega} = 3\\text{ Amperios (A)}$. La corriente es directamente proporcional al voltaje e inversamente proporcional a la resistencia.',
    invalidOptionsReasoning: {
      A: '$192\\text{ A}$ resulta de multiplicar voltaje por resistencia ($24 \\times 8$).',
      C: '$16\\text{ A}$ resulta de restar $24 - 8$.',
      D: '$0.33\\text{ A}$ resulta de dividir resistencia entre voltaje ($8 / 24$).'
    },
    socraticHints: {
      recordar: '¿Cómo se calcula la corriente $I$ con la Ley de Ohm ($I = V / R$)?',
      comprender: 'Divide el voltaje ($24\\text{ V}$) entre la resistencia ($8\\text{ }\\Omega$).',
      aplicar: 'Calcula: $24 / 8$.',
      analizar: '¿Qué opción tiene la respuesta exacta de $3\\text{ Amperios}$?'
    }
  },
  {
    id: 908,
    grade: 9,
    questionNumber: 8,
    icfesCode: 'CN-9-08-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Genética del sexo: Herencia ligada al cromosoma X (Daltonismo y Hemofilia)',
    contextText: `El daltonismo (ceguera a los colores rojo y verde) es un rasgo recesivo ligado al cromosoma sexual X ($X^d$). El alelo normal es dominante ($X^D$). 
Un hombre con visión normal ($X^D Y$) tiene hijos con una mujer portadora asintomática ($X^D X^d$).`,
    statement: `¿Cuál es la probabilidad de que un hijo VARÓN de esta pareja sea daltónico ($X^d Y$)?`,
    options: [
      { number: 1, letter: 'A', text: '0% de probabilidad' },
      { number: 2, letter: 'B', text: '50% de probabilidad para los hijos varones' },
      { number: 3, letter: 'C', text: '100% de probabilidad para todos los hijos' },
      { number: 4, letter: 'D', text: '75% de probabilidad para las hijas mujeres' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Resuelve problemas de herencia ligada al sexo en la especie humana interpretando cuadros de Punnett cromosómicos.',
    evidence: 'Calcula la probabilidad de transmisión de alelos recesivos en el cromosoma X a la descendencia masculina.',
    standard: 'Explico la herencia ligada al sexo y resuelvo problemas de transmisión genética humana.',
    justification: 'Los hijos varones reciben obligatoriamente el cromosoma $Y$ del padre y un cromosoma $X$ de la madre. Como la madre es heterocigota portadora ($X^D X^d$), el 50% de sus óvulos llevará $X^D$ (varón sano $X^D Y$) y el otro 50% llevará $X^d$ (varón daltónico $X^d Y$).',
    invalidOptionsReasoning: {
      A: 'La madre sí transmite el alelo recesivo en el 50% de sus gametos.',
      C: 'La mitad de los varones recibe el cromosoma $X^D$ normal de la madre.',
      D: 'Las hijas mujeres reciben el $X^D$ del padre, por lo que ninguna será daltónica (0% enfermas, 50% portadoras).'
    },
    socraticHints: {
      recordar: '¿Qué cromosoma sexual le da el padre a un hijo varón (el Y)?',
      comprender: '¿De quién recibe el varón su único cromosoma X (de la madre portadora $X^D X^d$)?',
      aplicar: 'Si la madre tiene dos cromosomas X distintos, ¿cuál es la probabilidad de entregar el que tiene el gen defectuoso?',
      analizar: '¿Qué opción indica un 50% de probabilidad en los hijos varones?'
    }
  },
  {
    id: 909,
    grade: 9,
    questionNumber: 9,
    icfesCode: 'CN-9-09-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Estequiometría química: Relación mol-masa y masa molar',
    contextText: `La masa molar del agua ($H_2O$) es de $18\\text{ g/mol}$ (Hidrógeno: $1\\text{ g/mol} \\times 2 = 2$; Oxígeno: $16\\text{ g/mol}$). Se tienen $54\\text{ gramos}$ de agua pura en un vaso de precipitados.`,
    statement: `¿Cuántos moles de moléculas de agua ($H_2O$) hay contenidos en esos 54 gramos de agua?`,
    options: [
      { number: 1, letter: 'A', text: '$1\\text{ mol}$' },
      { number: 2, letter: 'B', text: '$3\\text{ moles}$' },
      { number: 3, letter: 'C', text: '$18\\text{ moles}$' },
      { number: 4, letter: 'D', text: '$972\\text{ moles}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la cantidad de sustancia en moles a partir de la masa y la masa molar de un compuesto químico.',
    evidence: 'Aplica la relación estequiométrica $n = m / M$.',
    standard: 'Realizo cálculos estequiométricos de mol y masa en reacciones y sustancias químicas.',
    justification: 'El número de moles ($n$) se calcula dividiendo la masa dada ($m$) entre la masa molar ($M$): $n = \\frac{m}{M} = \\frac{54\\text{ g}}{18\\text{ g/mol}} = 3\\text{ moles}$.',
    invalidOptionsReasoning: {
      A: '$1\\text{ mol}$ de agua equivale exactamente a $18\\text{ g}$, no a $54\\text{ g}$.',
      C: '$18$ es la masa molar de 1 solo mol.',
      D: '$972$ resulta de multiplicar incorrectamente $54 \\times 18$.'
    },
    socraticHints: {
      recordar: '¿Cuántos gramos pesa 1 solo mol de agua?',
      comprender: 'Divide la masa total ($54\\text{ g}$) entre lo que pesa 1 mol ($18\\text{ g/mol}$).',
      aplicar: 'Calcula: $54 / 18$.',
      analizar: '¿Qué opción contiene exactamente $3\\text{ moles}$?'
    }
  },
  {
    id: 910,
    grade: 9,
    questionNumber: 10,
    icfesCode: 'CN-9-10-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Teorías de evolución: Homologías anatómicas y ancestro común',
    contextText: `Al comparar la estructura ósea de las extremidades anteriores de cuatro vertebrados (el brazo de un ser humano, la pata delantera de un gato, la aleta de una ballena y el ala de un murciélago), se observa que todos presentan exactamente el mismo patrón esquelético: un húmero, radio, cúbito, huesos del carpo, metacarpos y falanges, a pesar de que realizan funciones totalmente diferentes (agarrar, caminar, nadar y volar).`,
    statement: `¿Cómo se denominan estas estructuras anatómicas que comparten un mismo origen evolutivo y qué evidencia aportan a la biología moderna?`,
    options: [
      { number: 1, letter: 'A', text: 'Órganos análogos, que demuestran que las cuatro especies se originaron por separado sin relación evolutiva' },
      { number: 2, letter: 'B', text: 'Órganos homólogos, que demuestran una divergencia adaptativa a partir de un ancestro común tetrápodo' },
      { number: 3, letter: 'C', text: 'Órganos vestigiales sin ninguna utilidad biológica' },
      { number: 4, letter: 'D', text: 'Fósiles petrificados' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Identifica órganos homólogos y los utiliza como evidencia anatómica de la divergencia evolutiva y el ancestro común.',
    evidence: 'Distingue órganos homólogos (mismo origen embrionario y estructura básica, diferente función) de órganos análogos (misma función, diferente origen).',
    standard: 'Reconozco las evidencias morfológicas, anatómicas y moleculares que sustentan la evolución biológica.',
    justification: 'Las estructuras homólogas comparten el mismo plan arquitectónico y origen embrionario/genético heredado de un ancestro común. A través de la radiación adaptativa y la selección natural, estas extremidades se modificaron para diferentes funciones ecológicas.',
    invalidOptionsReasoning: {
      A: 'Los órganos análogos son aquellos con diferente estructura interna pero función similar por convergencia (como ala de mariposa y ala de ave).',
      C: 'Estas extremidades son plenamente funcionales y vitales para cada especie.',
      D: 'Son estructuras anatómicas de organismos vivos actuales.'
    },
    socraticHints: {
      recordar: '¿Cómo se llaman los órganos que tienen los mismos huesos internos pero sirven para cosas distintas?',
      comprender: '¿Por qué un murciélago, una ballena y un humano tienen los mismos huesos en el brazo?',
      aplicar: 'Distingue entre Homología (ancestro común) y Analogía (convergencia funcional).',
      analizar: '¿Qué opción clasifica estos órganos como homólogos evidenciando un ancestro común?'
    }
  },
  {
    id: 911,
    grade: 9,
    questionNumber: 11,
    icfesCode: 'CN-9-11-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Organismos Genéticamente Modificados (OGM / Transgénicos) en agricultura',
    contextText: `Mediante ingeniería genética se insertó en plantas de maíz el gen *Cry* de la bacteria del suelo *Bacillus thuringiensis* (maíz Bt). Este gen produce una proteína cristalina que es tóxica exclusivamente para las larvas del gusano cogollero que destruyen los cultivos, perforando su intestino al comer la planta, pero es completamente inocua e inofensiva para vertebrados y seres humanos.`,
    statement: `¿Cuál es la principal ventaja agronómica y ambiental del uso del maíz Bt en comparación con los cultivos convencionales?`,
    options: [
      { number: 1, letter: 'A', text: 'Hacer que las plantas no requieran agua para vivir' },
      { number: 2, letter: 'B', text: 'Reducir significativamente la aplicación de insecticidas químicos sintéticos tóxicos en el campo, disminuyendo la contaminación del suelo y fuentes hídricas' },
      { number: 3, letter: 'C', text: 'Impedir que el maíz sea comestible por los humanos' },
      { number: 4, letter: 'D', text: 'Transformar el maíz en un árbol de madera dura' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Analiza los beneficios y debates bioéticos/ambientales derivados de la aplicación de la biotecnología transgénica en el sector agrícola.',
    evidence: 'Reconoce la disminución del uso de plaguicidas neurotóxicos como beneficio de los cultivos Bt.',
    standard: 'Evalúo aplicaciones biotecnológicas en la agricultura y su impacto ambiental y socioeconómico.',
    justification: 'Al poseer resistencia genética intrínseca contra las plagas de lepidópteros diana, los agricultores reducen drásticamente las pulverizaciones de insecticidas químicos convencionales (como organofosforados), protegiendo la salud de los trabajadores agrícolas y la fauna benéfica del agroecosistema.',
    invalidOptionsReasoning: {
      A: 'El gen Bt confiere resistencia a plagas de insectos, no tolerancia extrema a sequía severa.',
      C: 'El grano de maíz Bt es seguro para el consumo animal y humano.',
      D: 'El maíz sigue siendo una planta gramínea herbácea monocotiledónea.'
    },
    socraticHints: {
      recordar: '¿Por qué los campesinos rocían venenos químicos en sus cultivos (para matar plagas de gusanos)?',
      comprender: 'Si la planta ya se defiende sola de las orugas, ¿qué químico tóxico ya no es necesario fumigar?',
      aplicar: 'Conecta el maíz transgénico Bt con la disminución del uso de insecticidas químicos.',
      analizar: '¿Qué opción resalta la reducción de plaguicidas sintéticos y la menor contaminación ambiental?'
    }
  },
  {
    id: 912,
    grade: 9,
    questionNumber: 12,
    icfesCode: 'CN-9-12-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Energía mecánica y fuerzas disipativas (Fricción y calor)',
    contextText: `Un trineo de $20\\text{ kg}$ se desliza por una colina nevada. En la cima tiene una energía mecánica total de $1.000\\text{ Joules}$ (energía potencial). Al llegar a la base de la colina, se mide su velocidad y se calcula que su energía cinética es de solo $850\\text{ Joules}$.`,
    statement: `De acuerdo con el Principio de Conservación de la Energía, ¿qué ocurrió con los $150\\text{ Joules}$ de energía mecánica faltantes?`,
    options: [
      { number: 1, letter: 'A', text: 'Fueron aniquilados y desaparecieron del universo' },
      { number: 2, letter: 'B', text: 'Se transformaron en energía térmica (calor) y sonido debido a la fuerza de fricción entre el trineo, la nieve y el aire' },
      { number: 3, letter: 'C', text: 'Se convirtieron en masa atómica adicional duplicando el peso del trineo' },
      { number: 4, letter: 'D', text: 'Fueron absorbidos por la luz solar' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Aplica el principio de conservación de la energía en presencia de fuerzas disipativas no conservativas.',
    evidence: 'Explica que el trabajo de la fricción degrada parte de la energía mecánica en energía térmica disipada.',
    standard: 'Explico la conservación de la energía total en sistemas con rozamiento.',
    justification: 'En presencia de fuerzas no conservativas como la fricción, la energía mecánica no se destruye sino que se transforma en energía no mecánica (principalmente calor y ondas sonoras): $E_{m\\text{ inicial}} = E_{m\\text{ final}} + Q_{\\text{fricción}} \\Rightarrow 1.000\\text{ J} = 850\\text{ J} + 150\\text{ J}$.',
    invalidOptionsReasoning: {
      A: 'La energía es indestructible conforme a la Primera Ley de la Termodinámica.',
      C: 'Las velocidades macroscópicas ordinarias no producen conversión relativista de energía a masa.',
      D: 'El calor se transfiere al suelo y al aire, no a la radiación solar incidente.'
    },
    socraticHints: {
      recordar: '¿Qué sucede cuando frotas tus manos con fuerza cuando tienes frío?',
      comprender: '¿A dónde se fue la energía que faltaba por culpa del rozamiento del trineo contra el suelo?',
      aplicar: 'Asocia el rozamiento con la producción de calor (energía térmica) y sonido.',
      analizar: '¿Qué opción describe la transformación de los 150 Joules en calor por fricción?'
    }
  },
  {
    id: 913,
    grade: 9,
    questionNumber: 13,
    icfesCode: 'CN-9-13-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Indagación: Efecto de la temperatura en la actividad enzimática de la catalasa',
    contextText: `Se evalúa la actividad de la enzima catalasa (extraída de hígado fresco) para descomponer peróxido de hidrógeno ($2\\text{ H}_2\\text{O}_2 \\xrightarrow{\\text{Catalasa}} 2\\text{ H}_2\\text{O} + \\text{O}_2$) a diferentes temperaturas, midiendo la altura de la columna de espuma de oxígeno producida en tubos de ensayo:
- Tubo 1 (a 0 °C): Espuma de $1\\text{ cm}$ (actividad muy baja por baja energía cinética).
- Tubo 2 (a 37 °C - temperatura corporal): Espuma de $10\\text{ cm}$ (actividad enzimática máxima óptima).
- Tubo 3 (a 80 °C - agua hirviente): Espuma de $0\\text{ cm}$ (actividad nula).`,
    statement: `¿Por qué a 80 °C la enzima catalasa pierde completamente su capacidad catalítica?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque a 80 °C la enzima se congela en cristales' },
      { number: 2, letter: 'B', text: 'Porque las altas temperaturas rompen los enlaces y puentes de hidrógeno de su estructura terciaria, provocando la desnaturalización irreversible de la proteína y la pérdida de su sitio activo' },
      { number: 3, letter: 'C', text: 'Porque el sustrato se transforma en oro' },
      { number: 4, letter: 'D', text: 'Porque a 80 °C las enzimas se multiplican por mitosis' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Interpreta el comportamiento de las enzimas frente a variables fisicoquímicas y explica el proceso de desnaturalización proteica.',
    evidence: 'Relaciona la pérdida de conformación tridimensional del sitio activo a altas temperaturas con la inactivación enzimática.',
    standard: 'Explico la función de las enzimas en las reacciones metabólicas y los factores que modifican su actividad.',
    justification: 'Las enzimas son proteínas globulares con una conformación espacial tridimensional muy específica. El calor excesivo desnaturaliza la enzima rompiendo sus enlaces secundarios y desarmando la forma del sitio activo, impidiendo que el sustrato ($H_2O_2$) encaje.',
    invalidOptionsReasoning: {
      A: 'A 80 °C hay calor extremo, no congelación.',
      C: 'Las reacciones biológicas no transmutan elementos químicos.',
      D: 'Las enzimas son moléculas químicas acelulares; no se dividen por mitosis.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a la clara de un huevo transparente cuando se cocina en agua hirviendo (se desnaturaliza la proteína)?',
      comprender: '¿Por qué las enzimas necesitan una temperatura adecuada y mueren con la fiebre o calor extremo?',
      aplicar: 'Relaciona la pérdida de la forma del sitio activo con la desnaturalización.',
      analizar: '¿Qué opción explica la desnaturalización proteica irreversible por ruptura de enlaces?'
    }
  },
  {
    id: 914,
    grade: 9,
    questionNumber: 14,
    icfesCode: 'CN-9-14-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Gases ideales: Ley de Boyle-Mariotte ($P_1 V_1 = P_2 V_2$ a temperatura constante)',
    contextText: `Una jeringa herméticamente cerrada contiene un volumen de gas de $V_1 = 60\\text{ mL}$ a una presión atmosférica inicial de $P_1 = 1.0\\text{ atm}$. Manteniendo la temperatura rigurosamente constante (proceso isotérmico), el émbolo se empuja hasta comprimir el gas a un volumen final de $V_2 = 20\\text{ mL}$ (un tercio del volumen original).`,
    statement: `De acuerdo con la Ley de Boyle ($P_1 \\cdot V_1 = P_2 \\cdot V_2$), ¿cuál es la nueva presión ($P_2$) que ejerce el gas comprimido dentro de la jeringa?`,
    options: [
      { number: 1, letter: 'A', text: '$0.33\\text{ atm}$' },
      { number: 2, letter: 'B', text: '$3.0\\text{ atm}$' },
      { number: 3, letter: 'C', text: '$1.0\\text{ atm}$' },
      { number: 4, letter: 'D', text: '$120\\text{ atm}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Aplica la ley de Boyle para calcular variables de estado de un gas ideal en procesos isotérmicos.',
    evidence: 'Resuelve $P_2 = (P_1 \\cdot V_1) / V_2$ demostrando la relación inversamente proporcional entre presión y volumen.',
    standard: 'Explico el comportamiento de los gases ideales a partir de las leyes de los gases.',
    justification: 'Despejando $P_2$: $P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{1.0\\text{ atm} \\times 60\\text{ mL}}{20\\text{ mL}} = 3.0\\text{ atm}$. Al reducir el volumen a una tercera parte, las moléculas chocan con tres veces más frecuencia contra las paredes de la jeringa, triplicando la presión.',
    invalidOptionsReasoning: {
      A: '$0.33\\text{ atm}$ violaría la ley; al comprimir un gas la presión aumenta, nunca disminuye.',
      C: 'La presión debe aumentar al reducirse el espacio disponible.',
      D: '$120\\text{ atm}$ resulta de multiplicar incorrectamente $60 \\times 2$.'
    },
    socraticHints: {
      recordar: '¿Qué le pasa a la presión de un gas cuando lo comprimes en un espacio más pequeño (aumenta o disminuye)?',
      comprender: 'Aplica la fórmula: $P_2 = (P_1 \\times V_1) / V_2 = (1.0 \\times 60) / 20$.',
      aplicar: 'Calcula: $60 / 20$.',
      analizar: '¿Qué opción contiene el valor exacto de $3.0\\text{ atm}$?'
    }
  },
  {
    id: 915,
    grade: 9,
    questionNumber: 15,
    icfesCode: 'CN-9-15-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Evolución humana: Bipedismo y encefalización',
    contextText: `En el registro fósil de los homínidos (*Australopithecus*, *Homo habilis*, *Homo erectus*, *Homo sapiens*), se identifican dos grandes hitos evolutivos anatómicos que transformaron el linaje humano:
1. Adopción de la postura bípeda erguida (modificación de la pelvis, columna en forma de S y posición anterior del *foramen magnum*).
2. Progresivo aumento de la capacidad craneana (encefalización) y desarrollo del lóbulo frontal.`,
    statement: `¿Cuál fue una consecuencia adaptativa directa de la locomoción bípeda erguida que impulsó el desarrollo cultural y tecnológico humano?`,
    options: [
      { number: 1, letter: 'A', text: 'Pérdida de la visión binocular' },
      { number: 2, letter: 'B', text: 'Liberación de las extremidades anteriores (manos) para la manipulación fina, transporte de alimentos y fabricación de herramientas líticas complejas' },
      { number: 3, letter: 'C', text: 'Incapacidad para comunicarse vocalmente' },
      { number: 4, letter: 'D', text: 'Reducción de la velocidad de desplazamiento a cuatro patas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica las adaptaciones anatómicas y consecuencias evolutivas del bipedismo en el linaje de los homínidos.',
    evidence: 'Relaciona la liberación de las manos con el uso y fabricación de herramientas y el desarrollo cerebral.',
    standard: 'Explico las principales etapas evolutivas y adaptativas de los homínidos hasta el ser humano actual.',
    justification: 'Al caminar sobre dos piernas, las manos quedaron liberadas de la función locomotora, permitiendo el desarrollo de la prensión de precisión con el pulgar oponible, la manufactura de utensilios cortantes y la retroalimentación neurocognitiva con el encéfalo.',
    invalidOptionsReasoning: {
      A: 'Los primates conservaron y perfeccionaron la visión estereoscópica tridimensional.',
      C: 'El lenguaje y la fonación se potenciaron con el descenso laríngeo y el cerebro social.',
      D: 'Aunque se perdió el cuadrupedismo arbóreo rápido, el beneficio del bipedismo fue la liberación manual y el ahorro energético en marchas largas.'
    },
    socraticHints: {
      recordar: '¿Para qué quedaron libres los brazos y manos cuando los ancestros humanos empezaron a caminar en dos pies?',
      comprender: '¿Cómo ayudó tener las manos libres a crear lanzas, cuchillos de piedra y dominar el fuego?',
      aplicar: 'Asocia el bipedismo con la liberación de las manos para fabricar tecnología.',
      analizar: '¿Qué opción señala la liberación de las manos y la fabricación de herramientas complejas?'
    }
  },
  {
    id: 916,
    grade: 9,
    questionNumber: 16,
    icfesCode: 'CN-9-16-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Eutrofización de lagunas por fertilizantes agrícolas (NPK)',
    contextText: `En los arrozales y cultivos aledaños a la meseta de Ibagué se aplican fertilizantes ricos en nitrógeno ($N$) y fósforo ($P$). Durante las lluvias, la escorrentía arrastra estos nutrientes hacia una laguna cercana:
1. Ocurre una proliferación explosiva de microalgas y lentejas de agua en la superficie (*bloom* algal).
2. La densa capa de algas superficiales bloquea el paso de la luz solar hacia el fondo, matando la vegetación subacuática.
3. Las bacterias descomponedoras proliferan consumiendo masivamente el oxígeno disuelto ($O_2$) para degradar la biomasa muerta.
4. El agua se vuelve anóxica (sin oxígeno) causando la muerte masiva de peces por asfixia.`,
    statement: `¿Cómo se denomina este proceso de degradación ambiental de cuerpos de agua provocado por el exceso de nutrientes?`,
    options: [
      { number: 1, letter: 'A', text: 'Eutrofización cultural o antrópica' },
      { number: 2, letter: 'B', text: 'Acidificación oceánica' },
      { number: 3, letter: 'C', text: 'Desertificación del suelo' },
      { number: 4, letter: 'D', text: 'Lluvia ácida estratosférica' }
    ],
    correctOption: 1,
    correctLetter: 'A',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Identifica y describe la secuencia ecológica del fenómeno de eutrofización antrópica en cuerpos de agua dulce.',
    evidence: 'Relaciona el exceso de nitrógeno y fósforo con el agotamiento del oxígeno disuelto y la mortandad de fauna acuática.',
    standard: 'Evalúo el impacto ambiental de las prácticas agrícolas intensivas sobre las cuencas hídricas.',
    justification: 'La eutrofización es el enriquecimiento excesivo de nutrientes inorgánicos en un ecosistema acuático que desencadena proliferación descontrolada de productores primarios, hipoxia por descomposición bacteriana y colapso de la comunidad de peces.',
    invalidOptionsReasoning: {
      B: 'La acidificación oceánica se debe a la absorción de $CO_2$ en los mares, no a fertilizantes en lagunas.',
      C: 'La desertificación ocurre en tierras áridas terrestres.',
      D: 'La lluvia ácida se forma por óxidos de azufre y nitrógeno en la atmósfera.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama el fenómeno cuando un lago se llena de algas verdes por culpa del abono de las fincas y mueren los peces?',
      comprender: '¿Qué palabra técnica describe el enriquecimiento excesivo de nutrientes?',
      aplicar: 'Distingue Eutrofización de Acidificación o Desertificación.',
      analizar: '¿Qué opción identifica el término Eutrofización antrópica?'
    }
  },
  {
    id: 917,
    grade: 9,
    questionNumber: 17,
    icfesCode: 'CN-9-17-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Cinemática: Caída libre y aceleración de la gravedad ($g$)',
    contextText: `Desde la terraza de un edificio de 45 metros de altura en Ibagué se deja caer un objeto desde el reposo ($v_0 = 0$). Despreciando la resistencia del aire y considerando la gravedad como $g = 10\\text{ m/s}^2$:
La posición vertical viene dada por $y = \\frac{1}{2} g t^2$.`,
    statement: `¿Cuánto tiempo tarda el objeto en llegar al suelo ($45\\text{ m} = \\frac{1}{2}(10)t^2$)?`,
    options: [
      { number: 1, letter: 'A', text: '$9\\text{ segundos}$' },
      { number: 2, letter: 'B', text: '$3\\text{ segundos}$' },
      { number: 3, letter: 'C', text: '$4.5\\text{ segundos}$' },
      { number: 4, letter: 'D', text: '$0.5\\text{ segundos}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula el tiempo de caída libre de un cuerpo a partir de la altura y la aceleración gravitacional.',
    evidence: 'Despeja y resuelve $t = \\sqrt{2h / g}$.',
    standard: 'Aplico las ecuaciones del movimiento uniformemente acelerado en la caída libre de cuerpos.',
    justification: 'Despejando el tiempo: $45 = 5 t^2 \\Rightarrow t^2 = \\frac{45}{5} = 9 \\Rightarrow t = \\sqrt{9} = 3\\text{ segundos}$.',
    invalidOptionsReasoning: {
      A: '$9\\text{ s}$ es el valor de $t^2$ antes de extraer la raíz cuadrada.',
      C: '$4.5\\text{ s}$ resulta de dividir $45 / 10$ sin considerar el factor $1/2$.',
      D: '$0.5\\text{ s}$ es un cálculo erróneo.'
    },
    socraticHints: {
      recordar: '¿Cómo se resuelve la ecuación $45 = 5 \\cdot t^2$?',
      comprender: 'Divide 45 entre 5 para hallar $t^2$. ¿Qué número obtienes (9)?',
      aplicar: 'Sácale la raíz cuadrada a 9 ($\sqrt{9}$).',
      analizar: '¿Qué opción contiene el resultado exacto de $3\\text{ segundos}$?'
    }
  },
  {
    id: 918,
    grade: 9,
    questionNumber: 18,
    icfesCode: 'CN-9-18-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Mutaciones genéticas puntuales: Silenciosas, Con cambio de sentido y Sin sentido',
    contextText: `En el código genético, un codón de ARNm $\\text{5'-GAG-3'}$ codifica para el aminoácido Ácido Glutámico. Se analizan dos mutaciones puntuales por sustitución de una base en el ADN:
- Mutación 1: El codón cambia a $\\text{5'-GAA-3'}$, el cual también codifica para Ácido Glutámico (la proteína resultante no sufre ninguna alteración).
- Mutación 2: El codón cambia a $\\text{5'-UAG-3'}$, el cual es un codón de parada o Stop prematuro que interrumpe la síntesis de la proteína, produciendo un polipéptido truncado no funcional.`,
    statement: `¿Cómo se clasifican respectivamente la Mutación 1 y la Mutación 2 a nivel molecular?`,
    options: [
      { number: 1, letter: 'A', text: 'Mutación 1: Sin sentido; Mutación 2: Silenciosa' },
      { number: 2, letter: 'B', text: 'Mutación 1: Mutación silenciosa (sinónima); Mutación 2: Mutación sin sentido (nonsense o terminación prematura)' },
      { number: 3, letter: 'C', text: 'Ambas son mutaciones por inserción de marco de lectura' },
      { number: 4, letter: 'D', text: 'Ambas mutaciones producen proteínas gigantes' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Clasifica las mutaciones genéticas a nivel puntual y explica su efecto fenotípico sobre la estructura proteica.',
    evidence: 'Distingue mutaciones silenciosas (debido a la redundancia del código genético) de mutaciones sin sentido generadoras de codones stop.',
    standard: 'Explico las mutaciones génicas y cromosómicas y su impacto en la variabilidad y enfermedades.',
    justification: 'Una mutación silenciosa sustituye un nucleótido pero, por la degeneración del código genético, codifica el mismo aminoácido. Una mutación sin sentido convierte un codón de aminoácido en un codón stop ($\text{UAG, UAA, UGA}$), truncando y destruyendo la función de la proteína.',
    invalidOptionsReasoning: {
      A: 'Invierte las dos categorías de mutación.',
      C: 'No hubo inserción de bases sino sustitución puntual simple.',
      D: 'La mutación sin sentido acorta la proteína impidiendo su terminación normal.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama la mutación que cambia una letra pero la proteína queda exactamente igual (silenciosa)?',
      comprender: '¿Cómo se llama la mutación que introduce una orden de STOP prematura interrumpiendo la cadena (sin sentido)?',
      aplicar: 'Empareja la Mutación 1 con silenciosa y la Mutación 2 con sin sentido.',
      analizar: '¿Qué opción formula la clasificación correcta?'
    }
  },
  {
    id: 919,
    grade: 9,
    questionNumber: 19,
    icfesCode: 'CN-9-19-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Soluciones químicas: Concentración molar o Molaridad ($M$)',
    contextText: `Un estudiante de química prepara una solución disolviendo $2\\text{ moles}$ de cloruro de sodio ($NaCl$) en suficiente agua destilada hasta completar un volumen final exacto de $500\\text{ mL}$ ($0.5\\text{ Litros}$) de disolución.`,
    statement: `De acuerdo con la fórmula de la Molaridad ($M = \\frac{\\text{moles de soluto}}{\\text{Litros de solución}}$), ¿cuál es la concentración molar de la disolución preparada?`,
    options: [
      { number: 1, letter: 'A', text: '$1.0\\text{ M}$' },
      { number: 2, letter: 'B', text: '$4.0\\text{ M}$ (4.0 molar)' },
      { number: 3, letter: 'C', text: '$0.25\\text{ M}$' },
      { number: 4, letter: 'D', text: '$1000\\text{ M}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la concentración molar de disoluciones acuosas aplicando la definición de Molaridad.',
    evidence: 'Resuelve $M = n / V_{(\\text{L})}$ convirtiendo adecuadamente mililitros a litros.',
    standard: 'Expreso la concentración de soluciones en unidades químicas como la molaridad.',
    justification: 'Convirtiendo $500\\text{ mL}$ a litros: $500 / 1000 = 0.5\\text{ L}$. Aplicando la fórmula: $M = \\frac{2\\text{ moles}}{0.5\\text{ L}} = 4.0\\text{ mol/L} = 4.0\\text{ M}$.',
    invalidOptionsReasoning: {
      A: '$1.0\\text{ M}$ correspondería a 2 moles en 2 litros.',
      C: '$0.25\\text{ M}$ resulta de dividir erróneamente litros entre moles ($0.5 / 2$).',
      D: '$1000\\text{ M}$ no convierte los mililitros a litros.'
    },
    socraticHints: {
      recordar: '¿Cuántos litros equivalen $500\\text{ mL}$ de agua ($0.5\\text{ L}$)?',
      comprender: 'Divide los moles de soluto (2 moles) entre los litros ($0.5\\text{ L}$).',
      aplicar: 'Calcula: $2 / 0.5$.',
      analizar: '¿Qué opción tiene la concentración de $4.0\\text{ M}$?'
    }
  },
  {
    id: 920,
    grade: 9,
    questionNumber: 20,
    icfesCode: 'CN-9-20-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Energía nuclear vs Energías renovables y gestión de residuos radiactivos',
    contextText: `Las centrales nucleares de fisión generan grandes cantidades de electricidad sin emitir gases de efecto invernadero ($CO_2$) a la atmósfera durante su operación, utilizando la fisión de átomos de Uranio-235. No obstante, este proceso produce residuos radiactivos de alta actividad que permanecen emitiendo radiaciones ionizantes nocivas durante miles de años.`,
    statement: `¿Cuál es el principal reto de seguridad tecnológica y ambiental a largo plazo asociado a la energía nuclear de fisión?`,
    options: [
      { number: 1, letter: 'A', text: 'El excesivo humo negro que sale de sus chimeneas' },
      { number: 2, letter: 'B', text: 'El confinamiento seguro y almacenamiento geológico profundo de los desechos radiactivos de larga vida útil para evitar la contaminación de acuíferos y biosfera' },
      { number: 3, letter: 'C', text: 'Que no produce ningún vatio de electricidad' },
      { number: 4, letter: 'D', text: 'La destrucción de la gravedad terrestre' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Evalúa de manera crítica las ventajas y desventajas tecnológicas, ambientales y sanitarias de la energía nuclear.',
    evidence: 'Reconoce el desafío del aislamiento a largo plazo del combustible nuclear gastado.',
    standard: 'Analizo los pros y contras de diferentes fuentes de generación energética para la matriz global.',
    justification: 'Los elementos transuránicos y productos de fisión presentes en el combustible gastado poseen vidas medias de decenas de miles de años. El reto tecnológico primordial consiste en diseñar repositorios geológicos profundos estables que aíslen los radionúclidos de la biosfera y del ciclo hidrológico de forma permanente.',
    invalidOptionsReasoning: {
      A: 'Las torres de enfriamiento de las centrales nucleares solo emiten vapor de agua pura ($H_2O$), no humo negro.',
      C: 'La fisión nuclear es una de las fuentes energéticas más densas y eficientes existentes.',
      D: 'La energía nuclear no altera las leyes de la gravitación universal.'
    },
    socraticHints: {
      recordar: '¿Qué es lo que sale de las torres de una central nuclear (vapor de agua)?',
      comprender: '¿Por qué los residuos nucleares deben ser enterrados a kilómetros de profundidad en formaciones rocosas sólidas?',
      aplicar: 'Asocia el peligro de la radiación ionizante duradera con la necesidad de confinamiento geológico seguro.',
      analizar: '¿Qué opción plantea el almacenamiento seguro de los desechos radiactivos?'
    }
  }
];
