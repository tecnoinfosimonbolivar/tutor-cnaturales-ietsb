// Banco Oficial ICFES Evaluar para Avanzar - Grado 8° (Ciencias Naturales Oficial)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';

export const OFFICIAL_GRADE_8: Question[] = [
  {
    id: 801,
    grade: 8,
    questionNumber: 1,
    icfesCode: 'CN-8-01-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Mitosis vs Meiosis: División celular y variabilidad genética',
    contextText: `En los organismos con reproducción sexual ocurren dos tipos de división celular:
- Mitosis: Una célula somática diploide ($2n$) se divide en dos células hijas genéticamente idénticas a la progenitora ($2n$). Se utiliza para el crecimiento corporal, reparación y regeneración de tejidos.
- Meiosis: Una célula germinal diploide ($2n$) experimenta dos divisiones consecutivas con entrecruzamiento cromosómico (*crossing-over*) en profase I, originando cuatro células hijas haploides ($n$) con combinaciones genéticas únicas (gametos: óvulos y espermatozoides).`,
    statement: `¿Cuál es la importancia evolutiva fundamental de la Meiosis en comparación con la Mitosis?`,
    options: [
      { number: 1, letter: 'A', text: 'Generar clones idénticos sin ninguna mutación' },
      { number: 2, letter: 'B', text: 'Reducir a la mitad el número cromosómico y generar variabilidad genética mediante recombinación, permitiendo que las especies se adapten a cambios ambientales' },
      { number: 3, letter: 'C', text: 'Multiplicar por cuatro el número de cromosomas de la especie' },
      { number: 4, letter: 'D', text: 'Evitar que ocurra la fecundación' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Compara los procesos de mitosis y meiosis y explica la importancia de la meiosis en la variabilidad genética y la reproducción sexual.',
    evidence: 'Reconoce la reducción del número cromosómico ($2n \\to n$) y el entrecruzamiento genético como generadores de diversidad.',
    standard: 'Explico la reproducción celular (mitosis y meiosis) y su importancia en la transmisión genética.',
    justification: 'La meiosis cumple dos roles evolutivos clave: reduce a la mitad el material genético para que al unirse los gametos se restablezca la diploidía de la especie, y genera una inmensa diversidad genética mediante la recombinación homóloga y la segregación al azar de cromosomas.',
    invalidOptionsReasoning: {
      A: 'La generación de copias idénticas corresponde a la mitosis o reproducción asexual.',
      C: 'La meiosis reduce los cromosomas a la mitad ($n$), no los cuadruplica.',
      D: 'La meiosis es precisamente el proceso preparatorio esencial para que ocurra la fecundación.'
    },
    socraticHints: {
      recordar: '¿Por qué los hermanos nacidos de los mismos padres no son exactamente idénticos (excepto gemelos monocigóticos)?',
      comprender: '¿Qué ocurre durante el *crossing-over* en la Meiosis cuando los cromosomas intercambian fragmentos?',
      aplicar: 'Distingue entre reproducir células de la piel (mitosis) y fabricar gametos con diversidad (meiosis).',
      analizar: '¿Qué opción resume la reducción cromosómica y la variabilidad genética?'
    }
  },
  {
    id: 802,
    grade: 8,
    questionNumber: 2,
    icfesCode: 'CN-8-02-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Leyes de Mendel: Primera Ley y Cuadros de Punnett en cruces monohíbridos',
    contextText: `En las plantas de arveja de Gregor Mendel, el color amarillo de la semilla está determinado por el alelo dominante ($A$), mientras que el color verde está determinado por el alelo recesivo ($a$). Se cruza una planta homocigota dominante de semillas amarillas ($AA$) con una planta homocigota recesiva de semillas verdes ($aa$).`,
    statement: `¿Cuáles serán los genotipos y fenotipos esperados para el 100% de la primera generación filial ($F_1$)?`,
    options: [
      { number: 1, letter: 'A', text: '100% homocigotos recesivos ($aa$) con semillas verdes' },
      { number: 2, letter: 'B', text: '100% heterocigotos ($Aa$) con semillas amarillas' },
      { number: 3, letter: 'C', text: '50% amarillas y 50% verdes' },
      { number: 4, letter: 'D', text: '75% verdes y 25% amarillas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Aplica la primera ley de Mendel (Principio de Uniformidad) para predecir proporciones genotípicas y fenotípicas en cruces monohíbridos.',
    evidence: 'Construye e interpreta cuadros de Punnett determinando la dominancia completa de alelos.',
    standard: 'Reconozco las leyes de Mendel y resuelvo problemas de herencia genética elemental.',
    justification: 'Al cruzar parentales puros ($AA \\times aa$), el progenitor $AA$ solo aporta gametos con el alelo $A$, y el parental $aa$ solo gametos con el alelo $a$. Todos los descendientes de la $F_1$ reciben el genotipo heterocigoto $Aa$. Al estar presente el alelo dominante $A$, el 100% manifiesta el fenotipo de semilla amarilla.',
    invalidOptionsReasoning: {
      A: 'Para ser $aa$ ambos padres tendrían que haber aportado un alelo recesivo.',
      C: 'La proporción 50/50 resulta de un retrocruce de prueba ($Aa \\times aa$), no de líneas puras.',
      D: 'La proporción 3:1 (75% dominantes y 25% recesivos) se obtiene al cruzar la $F_1$ entre sí ($Aa \\times Aa$) en la generación $F_2$.'
    },
    socraticHints: {
      recordar: '¿Qué gameto aporta el padre $AA$ y qué gameto aporta la madre $aa$?',
      comprender: 'Si combinas $A$ con $a$, ¿cuál es el único genotipo posible para los hijos?',
      aplicar: 'Como el alelo $A$ (amarillo) domina sobre el $a$ (verde), ¿de qué color se verán las semillas?',
      analizar: '¿Qué opción indica 100% heterocigotos ($Aa$) con fenotipo amarillo?'
    }
  },
  {
    id: 803,
    grade: 8,
    questionNumber: 3,
    icfesCode: 'CN-8-03-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Regulación hormonal: Retroalimentación negativa de la glucemia por insulina y glucagón',
    contextText: `El páncreas endocrino regula la concentración de glucosa en la sangre (glucemia) mediante dos hormonas antagónicas producidas en los islotes de Langerhans:
- Insulina (células beta): Se secreta cuando la glucosa en sangre es alta (después de comer), estimulando la entrada de glucosa a las células y su almacenamiento como glucógeno en el hígado y músculo.
- Glucagón (células alfa): Se secreta en ayuno cuando la glucosa sanguínea desciende, estimulando al hígado a descomponer el glucógeno y liberar glucosa a la sangre.`,
    statement: `Si una persona no produce suficiente insulina debido a una alteración autoinmune que destruye sus células beta (Diabetes Mellitus Tipo 1), ¿qué consecuencia fisiológica se observará?`,
    options: [
      { number: 1, letter: 'A', text: 'La glucosa en sangre disminuirá hasta llegar a cero' },
      { number: 2, letter: 'B', text: 'La glucosa no podrá ingresar eficazmente a las células y se acumulará en la sangre (hiperglucemia crónica)' },
      { number: 3, letter: 'C', text: 'El hígado producirá insulina a través de la bilis' },
      { number: 4, letter: 'D', text: 'La persona dejará de respirar en segundos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica los mecanismos de homeostasis hormonal y retroalimentación negativa en la regulación de la glucemia humana.',
    evidence: 'Relaciona la deficiencia de insulina con la hiperglucemia patológica en la diabetes.',
    standard: 'Explico el funcionamiento del sistema endocrino y su papel en el control metabólico.',
    justification: 'La insulina actúa como la "llave" química que permite la translocación de transportadores GLUT4 a la membrana celular para captar glucosa. Sin insulina, la glucosa permanece atrapada en el torrente sanguíneo provocando hiperglucemia, mientras las células sufren déficit energético.',
    invalidOptionsReasoning: {
      A: 'La falta de insulina causa aumento severo de azúcar en sangre (hiperglucemia), no disminución.',
      C: 'El hígado no produce insulina; solo sintetiza glucógeno y proteínas.',
      D: 'La diabetes es un trastorno metabólico crónico, no una asfixia respiratoria fulminante.'
    },
    socraticHints: {
      recordar: '¿Cuál es la función principal de la insulina en el cuerpo después de que comemos carbohidratos?',
      comprender: 'Si no hay insulina para abrir la puerta de las células, ¿dónde se queda acumulada toda la glucosa?',
      aplicar: 'Conecta la falta de insulina con el término médico "azúcar alta en la sangre" o hiperglucemia.',
      analizar: '¿Qué opción describe la acumulación de glucosa en el torrente sanguíneo?'
    }
  },
  {
    id: 804,
    grade: 8,
    questionNumber: 4,
    icfesCode: 'CN-8-04-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Leyes de Newton: Segunda Ley ($F = m \\cdot a$) y aceleración',
    contextText: `Un bloque de masa $m = 4\\text{ kg}$ se encuentra sobre una superficie horizontal lisa sin fricción. Se le aplica una fuerza neta constante horizontal de magnitud $F = 20\\text{ N}$.`,
    statement: `De acuerdo con la Segunda Ley de Newton ($F = m \\cdot a$), ¿cuál es la aceleración que experimenta el bloque?`,
    options: [
      { number: 1, letter: 'A', text: '$80\\text{ m/s}^2$' },
      { number: 2, letter: 'B', text: '$5\\text{ m/s}^2$' },
      { number: 3, letter: 'C', text: '$16\\text{ m/s}^2$' },
      { number: 4, letter: 'D', text: '$0.2\\text{ m/s}^2$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Aplica la Segunda Ley de Newton para calcular la aceleración de un cuerpo a partir de la fuerza neta y la masa.',
    evidence: 'Despeja y resuelve numéricamente la relación $a = F / m$.',
    standard: 'Aplico las leyes de Newton para explicar el movimiento de los cuerpos bajo la acción de fuerzas.',
    justification: 'Despejando la aceleración de la Segunda Ley de Newton: $a = \\frac{F}{m} = \\frac{20\\text{ N}}{4\\text{ kg}} = 5\\text{ m/s}^2$. La aceleración es directamente proporcional a la fuerza e inversamente proporcional a la masa.',
    invalidOptionsReasoning: {
      A: '$80\\text{ m/s}^2$ resulta de multiplicar incorrectamente fuerza por masa ($20 \\times 4$).',
      C: '$16\\text{ m/s}^2$ resulta de restar $20 - 4$.',
      D: '$0.2\\text{ m/s}^2$ resulta de dividir masa entre fuerza ($4 / 20$).'
    },
    socraticHints: {
      recordar: '¿Cómo se despeja la aceleración $a$ de la fórmula $F = m \\cdot a$?',
      comprender: 'Divide la fuerza ($20\\text{ N}$) entre la masa ($4\\text{ kg}$).',
      aplicar: 'Realiza la división: $20 / 4$.',
      analizar: '¿Qué opción tiene el valor correcto de $5\\text{ m/s}^2$?'
    }
  },
  {
    id: 805,
    grade: 8,
    questionNumber: 5,
    icfesCode: 'CN-8-05-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Tercera Ley de Newton: Acción y Reacción',
    contextText: `Un nadador se encuentra dentro de una piscina en Ibagué. Para impulsarse hacia adelante con gran rapidez en el inicio de la carrera, apoya sus pies contra la pared rígida de concreto de la piscina y la empuja con una fuerza de $300\\text{ N}$ dirigida hacia atrás.`,
    statement: `De acuerdo con la Tercera Ley de Newton (Principio de Acción y Reacción), ¿qué fuerza ejerce la pared sobre el nadador?`,
    options: [
      { number: 1, letter: 'A', text: 'Una fuerza de $0\\text{ N}$ porque la pared no tiene músculos' },
      { number: 2, letter: 'B', text: 'Una fuerza de reacción de igual magnitud ($300\\text{ N}$) pero en sentido opuesto (hacia adelante), impulsando al nadador' },
      { number: 3, letter: 'C', text: 'Una fuerza de $600\\text{ N}$ hacia abajo' },
      { number: 4, letter: 'D', text: 'Una fuerza de $150\\text{ N}$ hacia la izquierda' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Identifica los pares de fuerzas de acción y reacción en situaciones cotidianas aplicando la Tercera Ley de Newton.',
    evidence: 'Reconoce que las fuerzas de acción y reacción actúan simultáneamente en cuerpos diferentes con igual magnitud y sentidos opuestos.',
    standard: 'Explico situaciones de interacción mecánica a partir de la Tercera Ley de Newton.',
    justification: 'La Tercera Ley de Newton establece que a toda fuerza de acción le corresponde una fuerza de reacción de igual magnitud y dirección, pero de sentido contrario, ejercida sobre el cuerpo que aplicó la fuerza original. La pared empuja al nadador hacia adelante con exactamente $300\\text{ N}$.',
    invalidOptionsReasoning: {
      A: 'Los objetos inanimados ejercen fuerzas de contacto normales en respuesta a una fuerza aplicada.',
      C: 'La magnitud de la reacción debe ser exactamente igual a la de la acción ($300\\text{ N}$), no el doble.',
      D: 'La dirección es colineal y opuesta, no arbitraria.'
    },
    socraticHints: {
      recordar: '¿Qué dice la famosa frase: "A toda acción corresponde una..."?',
      comprender: '¿Con qué magnitud y en qué sentido responde la pared cuando la empujas hacia atrás con 300 N?',
      aplicar: 'Observa que la fuerza de la pared es la que hace que el nadador salga disparado hacia adelante.',
      analizar: '¿Qué opción describe la fuerza de igual magnitud ($300\\text{ N}$) en sentido opuesto hacia adelante?'
    }
  },
  {
    id: 806,
    grade: 8,
    questionNumber: 6,
    icfesCode: 'CN-8-06-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Principio de Pascal y la Prensa Hidráulica',
    contextText: `Una prensa hidráulica consta de dos émbolos comunicados por un líquido incompresible (aceite hidráulico). El émbolo pequeño tiene un área $A_1 = 10\\text{ cm}^2$ y el émbolo grande tiene un área $A_2 = 100\\text{ cm}^2$ (diez veces mayor). Se aplica una fuerza $F_1 = 50\\text{ N}$ sobre el émbolo pequeño.`,
    statement: `De acuerdo con el Principio de Pascal ($P_1 = P_2 \\Rightarrow \\frac{F_1}{A_1} = \\frac{F_2}{A_2}$), ¿cuál es la magnitud de la fuerza $F_2$ obtenida en el émbolo grande para levantar un automóvil?`,
    options: [
      { number: 1, letter: 'A', text: '$5\\text{ N}$' },
      { number: 2, letter: 'B', text: '$500\\text{ N}$' },
      { number: 3, letter: 'C', text: '$50\\text{ N}$' },
      { number: 4, letter: 'D', text: '$1.000\\text{ N}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Aplica el principio de Pascal para calcular fuerzas amplificadas en sistemas hidráulicos.',
    evidence: 'Resuelve la ecuación $F_2 = F_1 \\cdot (A_2 / A_1)$ demostrando la ventaja mecánica de los fluidos.',
    standard: 'Explico aplicaciones tecnológicas de la presión en fluidos como la prensa hidráulica y los frenos de disco.',
    justification: 'Por el Principio de Pascal, la presión se transmite íntegramente por todo el fluido: $P = \\frac{F_1}{A_1} = \\frac{50\\text{ N}}{10\\text{ cm}^2} = 5\\text{ N/cm}^2$. En el émbolo grande: $F_2 = P \\cdot A_2 = 5\\text{ N/cm}^2 \\times 100\\text{ cm}^2 = 500\\text{ N}$. La fuerza se multiplica por el factor de ampliación de áreas (10 veces).',
    invalidOptionsReasoning: {
      A: '$5\\text{ N}$ es el valor de la presión por unidad de área, no la fuerza multiplicada total.',
      C: 'La fuerza se amplifica al aumentar el área del émbolo grande; no permanece igual.',
      D: 'Para obtener $1.000\\text{ N}$ el émbolo grande tendría que ser de $200\\text{ cm}^2$.'
    },
    socraticHints: {
      recordar: '¿Cuántas veces es más grande el área del segundo émbolo comparado con el primero ($100 / 10$)?',
      comprender: 'Si el área es 10 veces mayor, ¿cuántas veces se amplifica la fuerza aplicada?',
      aplicar: 'Multiplica la fuerza inicial ($50\\text{ N}$) por 10.',
      analizar: '¿Qué opción da como resultado exacto $500\\text{ N}$?'
    }
  },
  {
    id: 807,
    grade: 8,
    questionNumber: 7,
    icfesCode: 'CN-8-07-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ósmosis en células vegetales: Turgencia y Plasmólisis',
    contextText: `Tres células vegetales idénticas se colocan en tres recipientes con diferentes concentraciones salinas:
- Recipiente 1 (Medio hipotónico - Agua pura destilada): El agua entra masivamente a la célula por ósmosis; la vacuola se hincha empujando el citoplasma contra la pared celular resistente sin estallar (estado de turgencia).
- Recipiente 2 (Medio isotónico): Flujo neto de agua en equilibrio.
- Recipiente 3 (Medio hipertónico - Agua con 10% de sal): El agua sale rápidamente de la célula hacia el exterior; el citoplasma y la membrana se encogen y se desprenden de la pared celular (estado de plasmólisis).`,
    statement: `¿Por qué una planta cuyas raíces son regadas con agua salada concentrada (medio hipertónico) se marchita y muere rápidamente?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque las células de las raíces absorben demasiada agua hasta explotar' },
      { number: 2, letter: 'B', text: 'Porque las células pierden agua por ósmosis hacia el suelo salino sufriendo plasmólisis y deshidratación celular' },
      { number: 3, letter: 'C', text: 'Porque la sal impide la fotosíntesis en las flores' },
      { number: 4, letter: 'D', text: 'Porque las raíces se convierten en tallos' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Explica el fenómeno de la ósmosis a través de membranas semipermeables en medios hipotónicos, isotónicos e hipertónicos.',
    evidence: 'Relaciona la pérdida osmótica de agua con la deshidratación y plasmólisis vegetal.',
    standard: 'Explico los mecanismos de transporte pasivo (ósmosis y difusión) en células vivas.',
    justification: 'En un ambiente hipertónico exterior, la concentración de solutos es mayor afuera que dentro del citoplasma. Por gradiente osmótico, el agua se desplaza desde donde hay menor concentración de soluto (interior celular) hacia donde hay mayor concentración (suelo salino), provocando la pérdida de agua y plasmólisis letal.',
    invalidOptionsReasoning: {
      A: 'La lisis o estallido ocurre en glóbulos rojos animales en medios hipotónicos, no en raíces regadas con sal.',
      C: 'La causa primaria es la deshidratación osmótica radicular sistémica.',
      D: 'Las raíces no sufren metamorfosis a tallos por contacto con sal.'
    },
    socraticHints: {
      recordar: '¿Hacia dónde viaja el agua en la ósmosis: hacia donde hay más sal o hacia donde hay menos sal?',
      comprender: 'Si el suelo de la maceta tiene mucha sal afuera, ¿el agua sale de las raíces o entra a ellas?',
      aplicar: 'Asocia la salida masiva de agua con el estado de plasmólisis y marchitamiento.',
      analizar: '¿Qué opción explica la deshidratación celular por salida osmótica de agua?'
    }
  },
  {
    id: 808,
    grade: 8,
    questionNumber: 8,
    icfesCode: 'CN-8-08-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Principio de Arquímedes y Fuerza de Empuje',
    contextText: `Un cilindro de metal tiene un volumen de $0.002\\text{ m}^3$. Se sumerge completamente en agua pura (densidad del agua $\\rho = 1.000\\text{ kg/m}^3$). La aceleración de la gravedad es $g = 10\\text{ m/s}^2$.`,
    statement: `De acuerdo con el Principio de Arquímedes ($E = \\rho_{líquido} \\cdot g \\cdot V_{desplazado}$), ¿cuál es la magnitud de la fuerza de empuje hidrostático vertical ascendente que ejerce el agua sobre el cilindro?`,
    options: [
      { number: 1, letter: 'A', text: '$2\\text{ N}$' },
      { number: 2, letter: 'B', text: '$20\\text{ N}$' },
      { number: 3, letter: 'C', text: '$200\\text{ N}$' },
      { number: 4, letter: 'D', text: '$2.000\\text{ N}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula la fuerza de empuje que experimenta un cuerpo totalmente sumergido utilizando el principio de Arquímedes.',
    evidence: 'Aplica la fórmula $E = \\rho \\cdot g \\cdot V$ para obtener el valor del empuje en Newtons.',
    standard: 'Explico el principio de Arquímedes y las condiciones de flotabilidad de los cuerpos.',
    justification: 'Multiplicando los valores: $E = (1.000\\text{ kg/m}^3) \\times (10\\text{ m/s}^2) \\times (0.002\\text{ m}^3) = 10.000 \\times 0.002 = 20\\text{ N}$. El empuje es igual al peso del volumen de líquido desalojado.',
    invalidOptionsReasoning: {
      A: '$2\\text{ N}$ resulta de un error decimal en el cálculo.',
      C: '$200\\text{ N}$ correspondería a un volumen 10 veces mayor ($0.02\\text{ m}^3$).',
      D: '$2.000\\text{ N}$ es el producto sin multiplicar por el volumen decimal.'
    },
    socraticHints: {
      recordar: '¿Cuál es la fórmula del empuje de Arquímedes ($E = \\rho \\cdot g \\cdot V$)?',
      comprender: 'Multiplica $1.000 \\times 10 = 10.000$.',
      aplicar: 'Ahora multiplica $10.000 \\times 0.002$.',
      analizar: '¿Qué opción corresponde exactamente a $20\\text{ N}$?'
    }
  },
  {
    id: 809,
    grade: 8,
    questionNumber: 9,
    icfesCode: 'CN-8-09-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Balanceo de ecuaciones químicas y Ley de Conservación de la Materia',
    contextText: `En la combustión completa del gas propano ($C_3H_8$), el gas reacciona con oxígeno gaseoso ($O_2$) para producir dióxido de carbono ($CO_2$) y vapor de agua ($H_2O$):
$$\\underline{\\text{ a }}\\text{ C}_3\\text{H}_8 + \\underline{\\text{ b }}\\text{ O}_2 \\longrightarrow \\underline{\\text{ c }}\\text{ CO}_2 + \\underline{\\text{ d }}\\text{ H}_2\\text{O}$$`,
    statement: `¿Cuáles son los coeficientes estequiométricos enteros más pequeños ($a, b, c, d$) que balancean correctamente la ecuación química respetando la Ley de Lavoisier?`,
    options: [
      { number: 1, letter: 'A', text: '$1, 3, 3, 4$' },
      { number: 2, letter: 'B', text: '$1, 5, 3, 4$' },
      { number: 3, letter: 'C', text: '$2, 10, 6, 8$' },
      { number: 4, letter: 'D', text: '$1, 2, 3, 4$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Balancea ecuaciones químicas inorgánicas y orgánicas por el método de tanteo verificando la conservación de la masa.',
    evidence: 'Determina los coeficientes estequiométricos que igualan el número de átomos de cada elemento en reactivos y productos.',
    standard: 'Represento las reacciones químicas por medio de ecuaciones balanceadas.',
    justification: 'Balanceando: \n1) Carbono: 3 átomos en $C_3H_8 \\Rightarrow c = 3\\text{ CO}_2$.\n2) Hidrógeno: 8 átomos en $C_3H_8 \\Rightarrow d = 4\\text{ H}_2\\text{O}$ ($4 \\times 2 = 8$).\n3) Oxígeno en productos: $(3 \\times 2) + (4 \\times 1) = 6 + 4 = 10$ átomos de $O \\Rightarrow b = 5\\text{ O}_2$ ($5 \\times 2 = 10$). Los coeficientes enteros mínimos son: $1, 5, 3, 4$.',
    invalidOptionsReasoning: {
      A: 'Con $b = 3$, habría solo 6 átomos de oxígeno en reactivos frente a 10 en productos.',
      C: 'Aunque están balanceados, no son los coeficientes enteros mínimos más pequeños (se pueden simplificar entre 2).',
      D: 'Con $b = 2$ solo habría 4 átomos de oxígeno en reactivos.'
    },
    socraticHints: {
      recordar: '¿Cuántos átomos de Carbono y de Hidrógeno hay en el $C_3H_8$?',
      comprender: '¿Cuántos $CO_2$ necesitas para tener 3 carbonos y cuántos $H_2O$ para tener 8 hidrógenos?',
      aplicar: 'Cuenta los oxígenos del lado derecho ($3\\text{ CO}_2 + 4\\text{ H}_2\\text{O} = 6 + 4 = 10\\text{ O}$). ¿Qué número multiplicado por 2 da 10?',
      analizar: '¿Qué opción tiene la secuencia de coeficientes $1, 5, 3, 4$?'
    }
  },
  {
    id: 810,
    grade: 8,
    questionNumber: 10,
    icfesCode: 'CN-8-10-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Escala de pH y comportamiento de ácidos y bases',
    contextText: `La escala de pH mide la concentración de iones hidronio ($H^+$ o $H_3O^+$) en una solución acuosa a 25 °C:
- pH < 7: Solución ácida (ej. jugo de limón pH = 2.2, ácido estomacal pH = 1.5).
- pH = 7: Solución neutra (agua pura).
- pH > 7: Solución básica o alcalina (ej. bicarbonato de sodio pH = 8.5, hidróxido de sodio pH = 13.5).`,
    statement: `Si una persona sufre de acidez gástrica estomacal (exceso de ácido clorhídrico con pH = 1.2), ¿qué tipo de sustancia debe contener un medicamento antiácido para neutralizar el ardor estomacal?`,
    options: [
      { number: 1, letter: 'A', text: 'Un ácido concentrado más fuerte como ácido sulfúrico' },
      { number: 2, letter: 'B', text: 'Una base débil o sustancia alcalina (como hidróxido de magnesio o bicarbonato) que neutralice el exceso de ácido elevando el pH' },
      { number: 3, letter: 'C', text: 'Vinagre puro con pH = 2.5' },
      { number: 4, letter: 'D', text: 'Jugo de naranja puro' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica las reacciones de neutralización ácido-base en contextos biológicos y farmacológicos cotidianos.',
    evidence: 'Reconoce el uso de bases débiles para contrarrestar la hiperacidez estomacal.',
    standard: 'Identifico sustancias ácidas y básicas a partir de su pH y explico reacciones de neutralización.',
    justification: 'Una reacción de neutralización ocurre cuando un ácido reacciona con una base para formar una sal y agua: $\\text{Ácido} + \\text{Base} \\to \\text{Sal} + \\text{Agua}$. Para neutralizar el $HCl$ del estómago se emplea una base débil (como $Mg(OH)_2$ o $NaHCO_3$) que capta los protones $H^+$ sin causar daño a la mucosa gástrica.',
    invalidOptionsReasoning: {
      A: 'Un ácido fuerte aumentaría drásticamente la acidez perforando la pared gástrica.',
      C: 'El vinagre contiene ácido acético, lo que incrementaría la acidez estomacal.',
      D: 'El jugo de naranja contiene ácido cítrico y aumentaría el ardor.'
    },
    socraticHints: {
      recordar: '¿Qué tipo de sustancia química contrarresta o "anula" a un ácido?',
      comprender: '¿Cómo se llama la reacción entre un ácido y una base?',
      aplicar: 'Descarta cualquier opción que proponga agregar más ácido (vinagre, cítricos, ácido sulfúrico).',
      analizar: '¿Qué opción señala el uso de una base débil neutralizante como el hidróxido de magnesio?'
    }
  },
  {
    id: 811,
    grade: 8,
    questionNumber: 11,
    icfesCode: 'CN-8-11-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Dinámica de poblaciones: Crecimiento logístico y capacidad de carga (K)',
    contextText: `Una población de venados de cola blanca se introduce en una reserva natural protegida en la cordillera del Tolima. Durante los primeros años crece rápidamente (fase exponencial), pero a medida que el número de venados se acerca a 500 individuos, la tasa de natalidad se iguala con la de mortalidad debido a la competencia por pastos, refugio y agua, estabilizándose la población alrededor de 500 individuos (curva en forma de "S").`,
    statement: `¿Qué concepto ecológico representa el valor límite de 500 individuos que el ecosistema puede sostener de forma indefinida sin degradar sus recursos?`,
    options: [
      { number: 1, letter: 'A', text: 'Crecimiento exponencial infinito' },
      { number: 2, letter: 'B', text: 'Capacidad de carga del ecosistema ($K$)' },
      { number: 3, letter: 'C', text: 'Extinción masiva' },
      { number: 4, letter: 'D', text: 'Tasa de mutación espontánea' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Identifica y describe los modelos de crecimiento poblacional y el concepto de capacidad de carga ambiental.',
    evidence: 'Interpreta la meseta de la curva logística como el límite impuesto por la resistencia ambiental.',
    standard: 'Explico la dinámica de poblaciones biológicas y los factores limitantes de su crecimiento.',
    justification: 'La capacidad de carga ($K$) es el tamaño poblacional máximo de una especie que un entorno determinado puede sustentar de manera sostenible en el tiempo, determinado por los factores limitantes (alimento, espacio, depredación y agua).',
    invalidOptionsReasoning: {
      A: 'El crecimiento exponencial no tiene límites y forma una curva en "J", mientras que aquí la población se estabilizó.',
      C: 'La población está viva y estable en equilibrio, no extinta.',
      D: 'La capacidad de carga es un parámetro ecológico poblacional, no genético celular.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama el límite máximo de animales que caben en un bosque antes de que falte la comida?',
      comprender: '¿Qué letra ($K$) se usa en ecología para representar este techo ambiental?',
      aplicar: 'Relaciona la estabilización en 500 venados con el equilibrio de recursos.',
      analizar: '¿Qué opción define este concepto como la Capacidad de Carga del ecosistema?'
    }
  },
  {
    id: 812,
    grade: 8,
    questionNumber: 12,
    icfesCode: 'CN-8-12-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Contaminación atmosférica por material particulado ($PM_{2.5}$ y $PM_{10}$)',
    contextText: `En ciudades con alto tráfico automotor de vehículos diésel e industrias sin filtros, se emite a la atmósfera material particulado fino ($PM_{2.5}$, partículas con diámetro menor a 2.5 micrómetros). Por su tamaño microscópico, estas partículas no son retenidas por los vellos ni la mucosidad de la nariz.`,
    statement: `¿Cuál es el principal riesgo para la salud humana asociado a la inhalación crónica de $PM_{2.5}$?`,
    options: [
      { number: 1, letter: 'A', text: 'Fortalecimiento de la capacidad pulmonar' },
      { number: 2, letter: 'B', text: 'Penetración profunda hasta los alvéolos pulmonares e ingreso al torrente sanguíneo causando enfermedades respiratorias crónicas, infartos y cáncer' },
      { number: 3, letter: 'C', text: 'Aumento en la producción de glóbulos rojos sanos' },
      { number: 4, letter: 'D', text: 'Pérdida inmediata del esqueleto óseo' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Evalúa los efectos toxicológicos y epidemiológicos de la contaminación del aire por material particulado fino en la salud humana.',
    evidence: 'Relaciona el tamaño de $PM_{2.5}$ con su capacidad de penetración alvéolo-capilar sistémica.',
    standard: 'Analizo el impacto de las emisiones industriales y vehiculares en la calidad del aire y la salud pública.',
    justification: 'Las partículas $PM_{2.5}$ eluden las barreras mucociliares del tracto respiratorio superior y alcanzan los alvéolos pulmonares. Desde allí provocan inflamación pulmonar crónica (EPOC, asma), pueden cruzar la barrera alvéolo-capilar hacia la circulación sanguínea y generar trombosis, ateroesclerosis y mutaciones cancerígenas.',
    invalidOptionsReasoning: {
      A: 'El material particulado deteriora gravemente la función respiratoria.',
      C: 'No estimula la producción de glóbulos rojos sanos.',
      D: 'No disuelve los huesos de manera inmediata.'
    },
    socraticHints: {
      recordar: '¿Por qué el hollín y el humo negro del diésel son tan peligrosos?',
      comprender: 'Si las partículas son tan diminutas que entran directo a los alvéolos y a la sangre, ¿qué enfermedades pueden causar?',
      aplicar: 'Conecta $PM_{2.5}$ con afecciones respiratorias, vasculares y cáncer.',
      analizar: '¿Qué opción detalla con rigor científico el impacto en alvéolos y sistema circulatorio?'
    }
  },
  {
    id: 813,
    grade: 8,
    questionNumber: 13,
    icfesCode: 'CN-8-13-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Ondas mecánicas: Longitud de onda, Frecuencia y Velocidad de propagación',
    contextText: `Una onda sonora en el aire viaja a una velocidad constante de $v = 340\\text{ m/s}$. La frecuencia del sonido emitido por un instrumento musical es de $f = 170\\text{ Hz}$ (vibraciones por segundo).`,
    statement: `De acuerdo con la relación fundamental de las ondas ($v = \\lambda \\cdot f$), ¿cuál es la longitud de onda ($\\lambda$) de este sonido?`,
    options: [
      { number: 1, letter: 'A', text: '$0.5\\text{ m}$' },
      { number: 2, letter: 'B', text: '$2.0\\text{ m}$' },
      { number: 3, letter: 'C', text: '$57.800\\text{ m}$' },
      { number: 4, letter: 'D', text: '$510\\text{ m}$' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Calcula parámetros ondulatorios (longitud de onda, frecuencia y velocidad) utilizando la ecuación de onda $v = \\lambda \\cdot f$.',
    evidence: 'Despeja $\\lambda = v / f$ y realiza el cálculo cuantitativo exacto.',
    standard: 'Describo el comportamiento de las ondas mecánicas y electromagnéticas a partir de sus parámetros.',
    justification: 'Despejando la longitud de onda: $\\lambda = \\frac{v}{f} = \\frac{340\\text{ m/s}}{170\\text{ Hz}} = 2.0\\text{ m}$. Cada ciclo completo de la onda sonora mide exactamente 2 metros en el aire.',
    invalidOptionsReasoning: {
      A: '$0.5\\text{ m}$ resulta de dividir $170 / 340$ de forma invertida.',
      C: '$57.800\\text{ m}$ resulta de multiplicar incorrectamente velocidad por frecuencia ($340 \\times 170$).',
      D: '$510\\text{ m}$ resulta de sumar $340 + 170$.'
    },
    socraticHints: {
      recordar: '¿Cuál es la fórmula para despejar la longitud de onda $\\lambda$ a partir de $v = \\lambda \\cdot f$?',
      comprender: 'Divide la velocidad ($340\\text{ m/s}$) entre la frecuencia ($170\\text{ Hz}$).',
      aplicar: 'Calcula: $340 / 170$.',
      analizar: '¿Qué opción contiene el valor exacto de $2.0\\text{ m}$?'
    }
  },
  {
    id: 814,
    grade: 8,
    questionNumber: 14,
    icfesCode: 'CN-8-14-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Indagación: Tasa de transpiración vegetal y control de variables en el laboratorio',
    contextText: `Unos estudiantes investigan qué factor ambiental acelera más la pérdida de agua por transpiración foliar en plantas de café. Preparan cuatro plantas idénticas en macetas selladas (para que el agua solo pueda salir por las hojas) y miden la pérdida de masa en gramos tras 6 horas:
- Planta 1 (Condiciones normales de laboratorio: 22 °C, sin viento, humedad 60%): Perdió $12\\text{ g}$.
- Planta 2 (Con ventilador simulando viento fuerte constante): Perdió $38\\text{ g}$.
- Planta 3 (En cámara húmeda con 95% de humedad ambiental): Perdió $3\\text{ g}$.
- Planta 4 (Con lámpara de calor a 35 °C y aire seco): Perdió $45\\text{ g}$.`,
    statement: `¿Qué condiciones ambientales estimulan la máxima tasa de transpiración en las plantas analizadas?`,
    options: [
      { number: 1, letter: 'A', text: 'Alta humedad ambiental y temperaturas frías' },
      { number: 2, letter: 'B', text: 'Alta temperatura, baja humedad y presencia de corrientes de aire (viento)' },
      { number: 3, letter: 'C', text: 'Oscuridad total y suelos congelados' },
      { number: 4, letter: 'D', text: 'La transpiración no depende del clima' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Indagación',
    component: 'Entorno Vivo',
    affirmation: 'Analiza datos experimentales e identifica la combinación de variables que maximiza la transpiración vegetal.',
    evidence: 'Relaciona la temperatura y el viento con el gradiente de vapor de agua a través de los estomas.',
    standard: 'Diseño y desarrollo experimentos controlados para evaluar la transpiración y adaptación vegetal.',
    justification: 'Las plantas pierden vapor de agua a través de los estomas por gradiente de difusión. El aire caliente y seco y el viento continuo retiran la capa límite de humedad sobre la hoja aumentando el gradiente de evaporación (Planta 4 perdió 45 g y Planta 2 perdió 38 g). La alta humedad (Planta 3) casi detiene la transpiración.',
    invalidOptionsReasoning: {
      A: 'La alta humedad reduce el gradiente osmótico foliar (la Planta 3 solo perdió 3 g).',
      C: 'La oscuridad y el frío inducen el cierre estomático reduciendo la transpiración.',
      D: 'Los datos demuestran una correlación directa entre el clima y la pérdida de masa hídrica.'
    },
    socraticHints: {
      recordar: '¿Cuándo se seca más rápido la ropa lavada: en un día frío y lluvioso o en un día caluroso y con viento?',
      comprender: '¿Cuáles plantas perdieron la mayor cantidad de agua en el experimento (45 g y 38 g)?',
      aplicar: 'Asocia el calor, el aire seco y el viento con la máxima evaporación por los estomas.',
      analizar: '¿Qué opción resume estas condiciones climáticas?'
    }
  },
  {
    id: 815,
    grade: 8,
    questionNumber: 15,
    icfesCode: 'CN-8-15-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Clasificación de reacciones químicas inorgánicas',
    contextText: `Se analizan cuatro reacciones químicas:
1. $2\\text{ H}_2 + \\text{O}_2 \\longrightarrow 2\\text{ H}_2\\text{O}$
2. $2\\text{ KClO}_3 \\xrightarrow{\\Delta} 2\\text{ KCl} + 3\\text{ O}_2$
3. $\\text{Zn} + 2\\text{ HCl} \\longrightarrow \\text{ZnCl}_2 + \\text{H}_2$
4. $\\text{AgNO}_3 + \\text{NaCl} \\longrightarrow \\text{AgCl}_{\\downarrow} + \\text{NaNO}_3$`,
    statement: `¿Cómo se clasifican respectivamente las reacciones 1 y 2 según el tipo de transformación que sufren los reactivos?`,
    options: [
      { number: 1, letter: 'A', text: '1: Reacción de descomposición; 2: Reacción de síntesis (o combinación)' },
      { number: 2, letter: 'B', text: '1: Reacción de síntesis (o combinación); 2: Reacción de descomposición' },
      { number: 3, letter: 'C', text: 'Ambas son reacciones de neutralización ácido-base' },
      { number: 4, letter: 'D', text: 'Ambas son reacciones de combustión orgánica' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Clasifica las reacciones químicas en síntesis, descomposición, desplazamiento simple y doble sustitución.',
    evidence: 'Distingue la unión de dos sustancias simples en una compleja (síntesis) de la ruptura de un compuesto en varios productos (descomposición).',
    standard: 'Clasifico reacciones químicas a partir de los cambios estructurales en los reactivos.',
    justification: 'En la reacción 1, dos reactivos simples ($H_2$ y $O_2$) se unen para formar un solo producto ($H_2O$), lo que define una reacción de síntesis ($A + B \\to AB$). En la reacción 2, un solo reactivo complejo ($KClO_3$) se fragmenta por calor en dos sustancias más simples ($KCl$ y $O_2$), lo que define una reacción de descomposición ($AB \\to A + B$).',
    invalidOptionsReasoning: {
      A: 'Invierte los tipos de reacciones.',
      C: 'No hay ácidos ni bases en 1 ni 2.',
      D: 'No son compuestos con cadenas de carbono orgánicas.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama cuando dos cosas se juntan para formar una sola (síntesis)?',
      comprender: '¿Cómo se llama cuando una sustancia se rompe o divide en varias partes (descomposición)?',
      aplicar: 'Identifica la reacción 1 ($2\\text{ reactivos} \\to 1\\text{ producto}$) y la reacción 2 ($1\\text{ reactivo} \\to 2\\text{ productos}$).',
      analizar: '¿Qué opción empareja 1 con síntesis y 2 con descomposición?'
    }
  },
  {
    id: 816,
    grade: 8,
    questionNumber: 16,
    icfesCode: 'CN-8-16-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Reproducción sexual vs Reproducción asexual en plantas',
    contextText: `Un vivero de café en el Tolima puede propagar sus plantas de dos maneras:
- Método A (Asexual por esquejes o estacas): Se corta una rama de una planta élite y se siembra; enraíza y produce una planta genéticamente 100% idéntica (clon).
- Método B (Sexual por semillas): Ocurre polinización cruzada, fecundación del óvulo por el grano de polen y formación de semillas con variabilidad genética.`,
    statement: `Si en la región surge una plaga de hongos patógenos altamente agresiva (como la roya del café), ¿por qué un cultivo sembrado exclusivamente por el Método A (clonación asexual) corre mayor riesgo de destrucción total que un cultivo sembrado por semillas (Método B)?`,
    options: [
      { number: 1, letter: 'A', text: 'Porque las plantas clonadas crecen más lento' },
      { number: 2, letter: 'B', text: 'Porque al ser genéticamente idénticas, si el clon es susceptible al hongo, todas las plantas del cultivo enfermarán y morirán sin que haya variantes resistentes' },
      { number: 3, letter: 'C', text: 'Porque las semillas no tienen ADN' },
      { number: 4, letter: 'D', text: 'Porque los hongos no atacan plantas nacidas de semillas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Vivo',
    affirmation: 'Compara ventajas y desventajas ecológicas de la reproducción sexual y asexual frente a patógenos y cambios ambientales.',
    evidence: 'Explica la vulnerabilidad de poblaciones con nula diversidad genética (monocultivos clonales).',
    standard: 'Explico las ventajas adaptativas de la reproducción sexual frente a la asexual.',
    justification: 'La reproducción asexual produce clones sin variabilidad genética. Si un patógeno es capaz de superar las defensas inmunitarias de un clon, podrá infectar y aniquilar al 100% de los individuos de la plantación. La reproducción sexual genera combinaciones genéticas diversas, aumentando la probabilidad de que algunos individuos posean alelos de resistencia.',
    invalidOptionsReasoning: {
      A: 'La velocidad de crecimiento no es el factor determinante de la resistencia genética inmunitaria.',
      C: 'Las semillas contienen el ADN embrionario recombinado.',
      D: 'Los hongos atacan cualquier planta susceptible, pero en poblaciones diversas algunos individuos pueden sobrevivir.'
    },
    socraticHints: {
      recordar: '¿Qué significa que todas las plantas de un cultivo sean clones genéticos idénticos?',
      comprender: 'Si el veneno o la enfermedad mata a una planta, ¿qué le pasará a todas las demás que son genéticamente iguales?',
      aplicar: 'Reconoce el valor de la diversidad genética que aporta la reproducción sexual.',
      analizar: '¿Qué opción señala la falta de variantes resistentes en poblaciones clonales?'
    }
  },
  {
    id: 817,
    grade: 8,
    questionNumber: 17,
    icfesCode: 'CN-8-17-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Electronegatividad y tipos de enlaces covalentes: Polar vs Apolar',
    contextText: `La electronegatividad ($\chi$) es la tendencia relativa de un átomo a atraer hacia sí los electrones compartidos en un enlace químico:
- Molécula 1 ($H_2$ o $Cl_2$): Formada por dos átomos idénticos. La diferencia de electronegatividad es $\\Delta\\chi = 0$; los electrones se comparten equitativamente.
- Molécula 2 ($HCl$ o $H_2O$): Enlace entre átomos con diferente electronegatividad ($Cl = 3.16, H = 2.20 \\Rightarrow \\Delta\\chi = 0.96$). El átomo más electronegativo atrae con más fuerza los electrones formándose un dipolo eléctrico con cargas parciales ($\delta^-$ y $\delta^+$).`,
    statement: `¿Cómo se clasifican respectivamente los enlaces de la Molécula 1 y de la Molécula 2?`,
    options: [
      { number: 1, letter: 'A', text: 'Molécula 1: Covalente polar; Molécula 2: Covalente apolar' },
      { number: 2, letter: 'B', text: 'Molécula 1: Covalente apolar (no polar); Molécula 2: Covalente polar' },
      { number: 3, letter: 'C', text: 'Ambas moléculas tienen enlace iónico puro' },
      { number: 4, letter: 'D', text: 'Ambas moléculas tienen enlace metálico' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Físico',
    affirmation: 'Distingue entre enlace covalente polar y enlace covalente apolar a partir de la diferencia de electronegatividad.',
    evidence: 'Relaciona la formación de dipolos permanentes con la asimetría de carga en enlaces polares.',
    standard: 'Explico la polaridad de las moléculas a partir de la electronegatividad de los átomos enlazados.',
    justification: 'Cuando $\\Delta\\chi = 0$ (átomos iguales como $H_2$), la densidad electrónica es simétrica y el enlace es covalente apolar. Cuando $0 < \\Delta\\chi < 1.7$ (como en $HCl$), los electrones se desplazan hacia el elemento más electronegativo generando polos eléctricos ($\delta^+$ y $\delta^-$), lo que define un enlace covalente polar.',
    invalidOptionsReasoning: {
      A: 'Invierte las definiciones de polar y apolar.',
      C: 'No hay transferencia completa de electrones ni son redes iónicas sólidas cristalinas.',
      D: 'El hidrógeno y el cloro son no metales gaseosos, no metales.'
    },
    socraticHints: {
      recordar: '¿Qué significa "apolar" (sin polos o sin diferencia de carga)?',
      comprender: '¿Cómo se llama el enlace cuando un átomo atrae más los electrones creando un polo positivo y un polo negativo?',
      aplicar: 'Empareja: Átomos iguales ($H_2$) = Apolar; Átomos diferentes ($HCl$) = Polar.',
      analizar: '¿Qué opción contiene la secuencia Covalente apolar y Covalente polar?'
    }
  },
  {
    id: 818,
    grade: 8,
    questionNumber: 18,
    icfesCode: 'CN-8-18-CTS',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Efecto invernadero natural vs Calentamiento global antropogénico',
    contextText: `El efecto invernadero natural de la Tierra permite retener parte del calor emitido por la superficie terrestre gracias a gases como el vapor de agua ($H_2O$), dióxido de carbono ($CO_2$) y metano ($CH_4$), manteniendo una temperatura media global de unos 15 °C compatible con la vida. Sin embargo, desde la Revolución Industrial, la quema masiva de combustibles fósiles, la deforestación y la ganadería intensiva han disparado la concentración de $CO_2$ de $280\\text{ ppm}$ a más de $420\\text{ ppm}$.`,
    statement: `¿Cuál es la consecuencia directa del aumento desmedido en la concentración de gases de efecto invernadero debido a las actividades humanas?`,
    options: [
      { number: 1, letter: 'A', text: 'Un enfriamiento global que congelará todos los océanos' },
      { number: 2, letter: 'B', text: 'Una mayor retención de radiación infrarroja térmica que causa el calentamiento global, retroceso de glaciares y eventos climáticos extremos' },
      { number: 3, letter: 'C', text: 'La detención de la rotación de la Tierra' },
      { number: 4, letter: 'D', text: 'La desaparición de la fuerza de gravedad' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Ciencia, Tecnología y Sociedad (CTS)',
    component: 'Ciencia, Tecnología y Sociedad (CTS)',
    affirmation: 'Distingue entre el efecto invernadero natural indispensable para la vida y el calentamiento global antropogénico generado por emisiones fósiles.',
    evidence: 'Explica el mecanismo físico de absorción de radiación infrarroja por moléculas de $CO_2$ y $CH_4$.',
    standard: 'Analizo las causas y consecuencias del cambio climático global y propongo alternativas de mitigación.',
    justification: 'Los gases de efecto invernadero absorben la radiación infrarroja de longitud de onda larga emitida por la corteza terrestre caliente y la reemiten en todas direcciones. Al aumentar su concentración, se atrapa mayor cantidad de energía térmica en la troposfera elevando la temperatura media del planeta.',
    invalidOptionsReasoning: {
      A: 'El aumento de gases genera calentamiento, no enfriamiento global.',
      C: 'La rotación planetaria depende del momento angular terrestre, no de la composición de la atmósfera.',
      D: 'La gravedad terrestre depende de la masa del planeta y no se altera.'
    },
    socraticHints: {
      recordar: '¿Qué tipo de radiación térmica atrapan los gases como el $CO_2$ en la atmósfera?',
      comprender: '¿Por qué la quema desmedida de petróleo y carbón está sobrecalentando el planeta?',
      aplicar: 'Relaciona la mayor concentración de $CO_2$ con el aumento de calor y el deshielo de glaciares como el Nevado del Ruiz.',
      analizar: '¿Qué opción describe la retención excesiva de radiación infrarroja térmica?'
    }
  },
  {
    id: 819,
    grade: 8,
    questionNumber: 19,
    icfesCode: 'CN-8-19-EF',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Primera Ley de Newton: Principio de Inercia y cinturones de seguridad',
    contextText: `Un automóvil viaja a una velocidad constante de $80\\text{ km/h}$ por la variante de Ibagué. De repente, un obstáculo aparece y el conductor frena bruscamente en seco. Los pasajeros que no llevan puesto el cinturón de seguridad salen impulsados violentamente hacia adelante contra el parabrisas.`,
    statement: `¿Qué ley de la física explica por qué los cuerpos de los pasajeros continúan moviéndose hacia adelante cuando el vehículo se detiene intempestivamente?`,
    options: [
      { number: 1, letter: 'A', text: 'La Ley de Gravitación Universal' },
      { number: 2, letter: 'B', text: 'La Primera Ley de Newton (Ley de Inercia), que establece que todo cuerpo tiende a mantener su estado de movimiento a velocidad constante a menos que una fuerza externa neta actúe sobre él' },
      { number: 3, letter: 'C', text: 'La Ley de Ohm de circuitos eléctricos' },
      { number: 4, letter: 'D', text: 'El Principio de Arquímedes de flotación' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Explicación de fenómenos',
    component: 'Entorno Físico',
    affirmation: 'Explica situaciones cotidianas de movimiento y colisiones vehiculares aplicando la Primera Ley de Newton (Inercia).',
    evidence: 'Justifica el uso del cinturón de seguridad como la fuerza externa necesaria para frenar la inercia del pasajero.',
    standard: 'Explico la inercia como la tendencia de los cuerpos a resistir cambios en su estado de movimiento.',
    justification: 'Los pasajeros viajan a la misma velocidad que el auto ($80\\text{ km/h}$). Cuando los frenos aplican una fuerza sobre las ruedas del vehículo, los pasajeros continúan avanzando a $80\\text{ km/h}$ por inercia hasta que una fuerza externa (el cinturón de seguridad) frene su movimiento de manera segura.',
    invalidOptionsReasoning: {
      A: 'La gravedad atrae los cuerpos hacia el centro de la Tierra verticalmente, no explica el avance horizontal por inercia.',
      C: 'La ley de Ohm rige voltajes y corrientes en circuitos eléctricos.',
      D: 'El principio de Arquímedes describe empuje de fluidos, no inercia mecánica.'
    },
    socraticHints: {
      recordar: '¿Cómo se llama la propiedad de los cuerpos de seguir en movimiento si nadie los frena?',
      comprender: '¿Por qué es obligatorio usar cinturón de seguridad en los automóviles?',
      aplicar: 'Asocia la tendencia a seguir en línea recta con la Primera Ley de Newton.',
      analizar: '¿Qué opción define la Primera Ley de Newton y el Principio de Inercia?'
    }
  },
  {
    id: 820,
    grade: 8,
    questionNumber: 20,
    icfesCode: 'CN-8-20-EV',
    hasDiagram: true,
    diagramType: 'custom_svg',
    title: 'Segunda Ley de Mendel: Distribución independiente en cruces dihíbridos',
    contextText: `Mendel cruzó plantas de arveja considerando dos caracteres simultáneos:
- Color de la semilla: Amarillo dominante ($A$) vs Verde recesivo ($a$).
- Forma de la semilla: Lisa dominante ($B$) vs Rugosa recesiva ($b$).

Al cruzar dos plantas dihíbridas heterocigotas de la generación filial ($AaBb \\times AaBb$), los alelos para cada carácter se distribuyen a los gametos de manera independiente.`,
    statement: `¿Cuál es la proporción fenotípica clásica esperada en la descendencia de este cruce dihíbrido mendeliano?`,
    options: [
      { number: 1, letter: 'A', text: '$1:1:1:1$' },
      { number: 2, letter: 'B', text: '$9 : 3 : 3 : 1$ (9 Amarillas-Lisas, 3 Amarillas-Rugosas, 3 Verdes-Lisas, 1 Verde-Rugosa)' },
      { number: 3, letter: 'C', text: '$3 : 1$' },
      { number: 4, letter: 'D', text: '$100\\%$ Verdes-Rugosas' }
    ],
    correctOption: 2,
    correctLetter: 'B',
    competency: 'Uso comprensivo del conocimiento científico',
    component: 'Entorno Vivo',
    affirmation: 'Aplica la Segunda Ley de Mendel (Distribución Independiente) para calcular proporciones fenotípicas en cruces dihíbridos.',
    evidence: 'Reconoce la proporción clásica $9:3:3:1$ resultante de un cuadro de Punnett de 16 casillas.',
    standard: 'Resuelvo cruces genéticos dihíbridos aplicando la ley de segregación independiente.',
    justification: 'Al cruzarse dos dobles heterocigotos ($AaBb \\times AaBb$), cada progenitor produce cuatro tipos de gametos en igual proporción ($AB, Ab, aB, ab$). Al combinarse en un cuadro de Punnett de 16 casillas, se obtiene la proporción fenotípica universal de Mendel: 9 dominantes para ambos rasgos, 3 dominantes para el primero y recesivos para el segundo, 3 recesivos para el primero y dominantes para el segundo, y 1 doble recesivo ($9:3:3:1$).',
    invalidOptionsReasoning: {
      A: '$1:1:1:1$ se obtiene al realizar un cruce de prueba dihíbrido ($AaBb \\times aabb$).',
      C: '$3:1$ es la proporción de un cruce monohíbrido ($Aa \\times Aa$) de un solo carácter.',
      D: 'La combinación doble recesiva ($aabb$) solo representa 1/16 de la descendencia total.'
    },
    socraticHints: {
      recordar: '¿Cuántas casillas tiene el cuadro de Punnett de un cruce dihíbrido con dos características?',
      comprender: '¿Cuál es la famosa proporción de 16 partes descubierta por Gregor Mendel?',
      aplicar: 'Suma los números: $9 + 3 + 3 + 1 = 16$.',
      analizar: '¿Qué opción presenta la proporción canónica $9:3:3:1$?'
    }
  }
];
