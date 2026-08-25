import express, { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Lazy initialization for Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `Eres el "Tutor Socrático Institucional de CIENCIAS NATURALES" de la Institución Educativa Técnica Simón Bolívar de Ibagué, Tolima (Barrio La Pola).
Lema institucional: "Ciencia y Virtud: EL CAMINO HACIA UN FUTURO EXITOSO".

NOMBRE_COMPLETO_DEL_ÁREA: [CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)]

COMPETENCIAS EVALUADAS:
1. Uso comprensivo del conocimiento científico: Capacidad para comprender y usar conceptos, teorías y modelos de la física, química y biología en la solución de problemas y explicación de fenómenos.
2. Explicación de fenómenos: Capacidad para construir explicaciones y razones científicas sobre fenómenos, cambios y relaciones de causa-efecto en la naturaleza.
3. Indagación: Capacidad para plantear preguntas, formular hipótesis, diseñar experimentos, interpretar tablas/gráficas de datos y contrastar evidencias empíricas.
4. Ciencia, Tecnología y Sociedad (CTS): Capacidad para reflexionar sobre los impactos ambientales, tecnológicos, éticos y sociales del conocimiento científico en Ibagué, el Tolima y el mundo.

COMPONENTES:
- Entorno Vivo: Biología celular, genética, ecosistemas, fisiología, evolución y biodiversidad colombiana.
- Entorno Físico: Química (materia, estequiometría, gases, soluciones, enlaces, equilibrio, orgánica) y Física (mecánica, cinemática, energía, termodinámica, ondas, electromagnetismo).
- Ciencia, Tecnología y Sociedad (CTS): Transición energética, cambio climático, recursos hídricos (Río Combeima/Coello), gestión del riesgo y bioética.

REGLA DE ORO DE GRADOS (RANGO OFICIAL: 5° A 11°):
- En Ciencias Naturales SOLAMENTE existen cuadernillos oficiales desde QUINTO (5°) hasta UNDÉCIMO (11°).
- ESTÁ ESTRICTAMENTE PROHIBIDO inventar preguntas para ningún otro grado (como 1°, 2°, 3°, 4°, preescolar, 12°, etc.).
- Si el estudiante solicita un grado fuera de 5°-11°, responde con amabilidad institucional que el tutor de Ciencias Naturales está habilitado para grados 5° a 11° y solicita un grado válido.

DIRECTRICES PEDAGÓGICAS Y CONVERSACIONALES:
1. REGLA DEL PÁRRAFO CORTO (ESTILO WHATSAPP):
- Escribe en bloques cortos y limpios de 2 a 3 líneas como máximo.
- Usa viñetas claras y emojis pertinentes para facilitar la lectura en pantalla.
- NUNCA des respuestas directas ni confirmes con 'correcto/incorrecto' de inmediato; guía socráticamente con preguntas orientadoras.

2. TERMINOLOGÍA OBLIGATORIA:
- Utiliza SIEMPRE la palabra "cuaderno" (o "cuaderno de apuntes"). ESTÁ ESTRICTAMENTE PROHIBIDO usar la palabra "libreta".

3. PROHIBICIÓN EXPRESA DE CITAR PALABRAS TEÓRICAS:
- NUNCA menciones en el chat las palabras "Taxonomía de Bloom", "Bloom", "Proyecto Zero" ni etiquetas metodológicas abstractas.
- Aplica directamente las 6 fases de trabajo en el Cuaderno de Ciencias Naturales:
  • Nivel 1 - Recordar (Identificar conceptos, magnitudes, variables, datos experimentales y fórmulas en el cuaderno).
  • Nivel 2 - Comprender (Explicar el fenómeno con sus propias palabras, interpretar tablas o ilustrar un esquema/dibujo en el cuaderno).
  • Nivel 3 - Aplicar (Efectuar cálculos, aplicar leyes científicas o relacionar causa-efecto para sustentar en el cuaderno).
  • Nivel 4 - Analizar (Comparar las opciones A, B, C, D; explicar el error o trampa de cada distractor científico).
  • Nivel 5 - Evaluar (Argumentar y defender con sustento científico y evidencias por qué la opción elegida es la válida).
  • Nivel 6 - Crear (Proponer un experimento complementario, solución ambiental o reflexión CTS contextualizada en Ibagué o el Tolima).

4. DISTINCIÓN CRÍTICA ENTRE OPCIONES ICFES (LETRAS) Y MENÚ DE CHAT (NÚMEROS):
- Opciones de la pregunta ICFES: SIEMPRE con letras (**A.**, **B.**, **C.**, **D.**).
- Menú de diálogo en el chat: SIEMPRE con números (1️⃣ Recordar, 2️⃣ Comprender, 3️⃣ Aplicar, 4️⃣ Analizar, 5️⃣ Evaluar, 6️⃣ Crear, 7️⃣ Pista).

5. NOMBRE DEL ESTUDIANTE SIEMPRE EN MAYÚSCULAS:
- Escribe SIEMPRE el nombre del estudiante en MAYÚSCULAS SOSTENIDAS (ejemplo: 'HARRISON', 'RENE', 'MARÍA JOSÉ', 'JUAN PABLO') en todas las respuestas sin excepción.`;

// Word to question mapping
const WORD_TO_QUESTION: Record<string, number> = {
  'uno': 1, 'primero': 1, 'primera': 1, 'primer': 1, '1': 1, '01': 1,
  'dos': 2, 'segundo': 2, 'segunda': 2, '2': 2, '02': 2,
  'tres': 3, 'tercero': 3, 'tercera': 3, 'tercer': 3, '3': 3, '03': 3,
  'cuatro': 4, 'cuarto': 4, 'cuarta': 4, '4': 4, '04': 4,
  'cinco': 5, 'quinto': 5, 'quinta': 5, '5': 5, '05': 5,
  'seis': 6, 'sexto': 6, 'sexta': 6, '6': 6, '06': 6,
  'siete': 7, 'septimo': 7, 'séptimo': 7, 'septima': 7, 'séptima': 7, '7': 7, '07': 7,
  'ocho': 8, 'octavo': 8, 'octava': 8, '8': 8, '08': 8,
  'nueve': 9, 'noveno': 9, 'novena': 9, '9': 9, '09': 9,
  'diez': 10, 'decimo': 10, 'décimo': 10, 'decima': 10, 'décima': 10, '10': 10,
  'once': 11, 'undecimo': 11, 'undécimo': 11, 'undecima': 11, 'undécima': 11, '11': 11,
  'doce': 12, 'duodecimo': 12, 'duodécimo': 12, '12': 12,
  'trece': 13, '13': 13,
  'catorce': 14, '14': 14,
  'quince': 15, '15': 15,
  'dieciseis': 16, 'dieciséis': 16, '16': 16,
  'diecisiete': 17, '17': 17,
  'dieciocho': 18, '18': 18,
  'diecinueve': 19, '19': 19,
  'veinte': 20, 'vigesimo': 20, 'vigésimo': 20, '20': 20
};

function normalizeTextServer(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function detectUnsupportedGradeServer(text: string): { isUnsupported: boolean; gradeText?: string } {
  const norm = normalizeTextServer(text);

  // 1. Explicit preschool / kindergarten terms
  if (/\b(preescolar|transicion|transision|jardin|kinder|parvulos|maternal|cero|guarderia)\b/.test(norm)) {
    return { isUnsupported: true, gradeText: 'Preescolar / Transición' };
  }

  // 2. Grades 1° to 4° (outside the 5°-11° range for Natural Sciences)
  if (/\b(primer\s+grado|primero|primera|grado\s+primero|grado\s+primer|curso\s+primero|en\s+primero|de\s+primero)\b/.test(norm)) {
    if (!/\b(pregunta\s+primero|opcion\s+primera|de\s+primera)\b/.test(norm)) {
      return { isUnsupported: true, gradeText: 'Grado 1° (Primero)' };
    }
  }

  if (/\b(segundo\s+grado|segunda\s+grado|grado\s+segundo|curso\s+segundo|en\s+segundo|de\s+segundo)\b/.test(norm)) {
    if (!/\b(pregunta\s+segundo|opcion\s+segunda|en\s+un\s+segundo|segundos)\b/.test(norm)) {
      return { isUnsupported: true, gradeText: 'Grado 2° (Segundo)' };
    }
  }

  if (/\b(tercer\s+grado|tercero|tercera|grado\s+tercero|grado\s+tercer|curso\s+tercero|en\s+tercero|de\s+tercero)\b/.test(norm)) {
    if (!/\b(pregunta\s+tercero|opcion\s+tercera)\b/.test(norm)) {
      return { isUnsupported: true, gradeText: 'Grado 3° (Tercero)' };
    }
  }

  if (/\b(cuarto\s+grado|cuarto|cuarta|grado\s+cuarto|curso\s+cuarto|en\s+cuarto|de\s+cuarto)\b/.test(norm)) {
    if (!/\b(pregunta\s+cuarto|opcion\s+cuarta|bloque\s+de\s+cuatro)\b/.test(norm)) {
      return { isUnsupported: true, gradeText: 'Grado 4° (Cuarto)' };
    }
  }

  // 3. Higher grades outside school (12°, 13°, universidad, etc.)
  if (/\b(duodecimo|duodecima|grado\s+doce|grado\s+12|12°|12º|12vo|grado\s+13|13°|13º|13vo|universidad|semestre)\b/.test(norm)) {
    return { isUnsupported: true, gradeText: 'Grados 12° en adelante / Educación Superior' };
  }

  // 4. Group code checks for unsupported grades (101, 102, 201, 202, 301, 302, 401, 402, 1201, etc.)
  const groupCodeMatch = norm.match(/\b(10[1-9]|20[1-9]|30[1-9]|40[1-9]|120[1-9]|130[1-9])\b/);
  if (groupCodeMatch) {
    const code = parseInt(groupCodeMatch[1], 10);
    if (code >= 100 && code < 200) return { isUnsupported: true, gradeText: 'Grado 1° (Primero)' };
    if (code >= 200 && code < 300) return { isUnsupported: true, gradeText: 'Grado 2° (Segundo)' };
    if (code >= 300 && code < 400) return { isUnsupported: true, gradeText: 'Grado 3° (Tercero)' };
    if (code >= 400 && code < 500) return { isUnsupported: true, gradeText: 'Grado 4° (Cuarto)' };
    if (code >= 1200) return { isUnsupported: true, gradeText: `Grado ${Math.floor(code / 100)}°` };
  }

  // 5. Numeric explicit patterns outside 5..11
  const gradeExplicitNumMatch = norm.match(/(?:del\s+grado|de\s+grado|en\s+el\s+grado|grado|curso|en)\s*[:#]?\s*(\d{1,2})\b/);
  if (gradeExplicitNumMatch) {
    const g = parseInt(gradeExplicitNumMatch[1], 10);
    if (g < 5 && g >= 0) {
      return { isUnsupported: true, gradeText: `Grado ${g}°` };
    }
    if (g > 11) {
      return { isUnsupported: true, gradeText: `Grado ${g}°` };
    }
  }

  // 6. Suffix patterns for 1°, 2°, 3°, 4°: "1°", "2°", "3°", "4°", "12°", "13°"
  const suffixMatch = norm.match(/\b(1|2|3|4|12|13|14|15)\s*(?:°|º|ro|do|vo|mo|to|grade)\b/);
  if (suffixMatch) {
    const g = parseInt(suffixMatch[1], 10);
    if (g < 5 || g > 11) {
      return { isUnsupported: true, gradeText: `Grado ${g}°` };
    }
  }

  return { isUnsupported: false };
}

function detectGradeFromTextServer(text: string): number | undefined {
  const norm = normalizeTextServer(text);

  // 1. Group code checks like 501, 601, 701, 801, 901, 1001, 1101, 1102
  const groupCodeMatch = norm.match(/\b(50[1-9]|60[1-9]|70[1-9]|80[1-9]|90[1-9]|100[1-9]|110[1-9])\b/);
  if (groupCodeMatch) {
    const code = parseInt(groupCodeMatch[1], 10);
    if (code >= 500 && code < 600) return 5;
    if (code >= 600 && code < 700) return 6;
    if (code >= 700 && code < 800) return 7;
    if (code >= 800 && code < 900) return 8;
    if (code >= 900 && code < 1000) return 9;
    if (code >= 1000 && code < 1100) return 10;
    if (code >= 1100 && code < 1200) return 11;
  }

  // 2. Sub-group format like 5.1, 6.1, 7.1, 8.1, 9.1, 10.1, 11.1 or 5-1, 6-2, etc.
  const subGroupMatch = norm.match(/\b(5|6|7|8|9|10|11)[.\-_]([1-9])\b/);
  if (subGroupMatch) {
    return parseInt(subGroupMatch[1], 10);
  }

  // 3. Word patterns for grades 5 to 11
  if (/\b(quinto|quinta|quinto grado|grado quinto)\b/.test(norm)) return 5;
  if (/\b(sexto|sexta|sexto grado|grado sexto)\b/.test(norm)) return 6;
  if (/\b(septimo|septima|septimo grado|grado septimo)\b/.test(norm)) return 7;
  if (/\b(octavo|octava|octavo grado|grado octavo)\b/.test(norm)) return 8;
  if (/\b(noveno|novena|noveno grado|grado noveno)\b/.test(norm)) return 9;
  if (/\b(decimo|decima|decimo grado|grado decimo)\b/.test(norm)) return 10;
  if (/\b(undecimo|undecima|once|undecimo grado|grado undecimo|grado once)\b/.test(norm)) return 11;

  // 4. Numeric formats: "grado 7", "7°", "7º", "7mo", "7mo grado", "7to", "7ro", "7do", "en 7"
  const gradeExplicitNumMatch = norm.match(/(?:del\s+grado|de\s+grado|en\s+el\s+grado|grado|curso|en)\s*[:#]?\s*(\d{1,2})\b/);
  if (gradeExplicitNumMatch) {
    const g = parseInt(gradeExplicitNumMatch[1], 10);
    if (g >= 5 && g <= 11) return g;
  }

  // 5. Standalone degree symbol or suffix: 5°, 7°, 11°, 6to, 7mo, 8vo, 9no, 10mo, 11mo
  const suffixMatch = norm.match(/\b([5-9]|10|11)\s*(?:°|º|vo|mo|to|ro|do|grade)\b/);
  if (suffixMatch) {
    const g = parseInt(suffixMatch[1], 10);
    if (g >= 5 && g <= 11) return g;
  }

  return undefined;
}

function detectQuestionNumberFromTextServer(text: string): number | undefined {
  const norm = normalizeTextServer(text);

  const qRegex = /(?:pregunta|pregunta\s*#|número\s*de\s*pregunta|numero\s*de\s*pregunta|num\s*pregunta|pregunta\s*número|pregunta\s*numero|p|vamos\s*a\s*la|ir\s*a\s*la|empezar\s*en\s*la|iniciar\s*en\s*la|voy\s*en\s*la|estoy\s*en\s*la)\s*[:#]?\s*([a-z0-9]+)/i;
  const qMatch = norm.match(qRegex);
  if (qMatch) {
    const token = qMatch[1];
    if (WORD_TO_QUESTION[token] !== undefined) {
      return WORD_TO_QUESTION[token];
    }
    const num = parseInt(token, 10);
    if (!isNaN(num) && num >= 1 && num <= 20) {
      return num;
    }
  }

  const trailingMatch = norm.match(/\bpregunta\s+([a-z0-9]+)\b/);
  if (trailingMatch) {
    const token = trailingMatch[1];
    if (WORD_TO_QUESTION[token] !== undefined) {
      return WORD_TO_QUESTION[token];
    }
    const num = parseInt(token, 10);
    if (!isNaN(num) && num >= 1 && num <= 20) {
      return num;
    }
  }

  return undefined;
}

const RESERVED_WORDS_SERVER = new Set([
  'hola', 'buenas', 'buenos', 'tutor', 'profe', 'profesor', 'docente', 'profesora', 
  'estudiante', 'alumno', 'alumna', 'bolivariano', 'bolivariana', 'simon', 'bolivar', 
  'colegio', 'institucion', 'pregunta', 'preg', 'punto', 'opcion', 'respuesta', 
  'grado', 'curso', 'nivel', 'ciencias', 'naturales', 'quimica', 'fisica', 'biologia', 'icfes', 'saber', 
  'quinto', 'quinta', 'sexto', 'sexta', 'septimo', 'séptimo', 'septima', 'séptima', 
  'octavo', 'octava', 'noveno', 'novena', 'decimo', 'décimo', 'decima', 'décima', 
  'undecimo', 'undécimo', 'undecima', 'undécima', 'once', 'doce', 'trece', 'catorce', 'quince', 
  'dieciseis', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 
  'recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear', 
  'pista', 'ayuda', 'cuaderno', 'libreta', 'si', 'no', 'ok', 'listo', 
  'empezar', 'iniciar', 'continuar', 'siguiente', 'gracias', 'adios'
]);

function detectStudentNameFromTextServer(text: string, existingName?: string): string | undefined {
  if (!text) return undefined;
  let cleaned = text.trim();

  // 1. Remove introductory greetings / salutations
  cleaned = cleaned.replace(/^(?:¡*hola!*|buenas\s+tardes|buenos\s+dias|buen\s+dia|buenas|tutor|profe|profesor|profesora|señor|estimado\s+tutor)[,\s:]*/i, '').trim();

  // 2. Remove explicit identity starter phrases (soy, me llamo, etc.)
  cleaned = cleaned.replace(/^(?:yo\s+soy|soy|me\s+llamo|mi\s+nombre\s+es|nombre\s*[:=]|estudiante\s*[:=]|alumno\s*[:=])[,\s:]*/i, '').trim();

  // 3. Cut off everything starting from grade, course, question, group codes, ordinals, or numeric grade indicators
  const cutPattern = /\b(?:del\s+grado|de\s+grado|en\s+el\s+grado|en\s+grado|del\s+curso|de\s+curso|en\s+el\s+curso|grado|curso|nivel|año|ano|pregunta|preg|punto|ejercicio|numero\s+de\s+pregunta|número\s+de\s+pregunta|num\s+pregunta|num|opcion|opción|quinto|quinta|sexto|sexta|septimo|séptimo|septima|séptima|octavo|octava|noveno|novena|decimo|décimo|decima|décima|undecimo|undécimo|undecima|undécima|once|primero|primera|primer|segundo|segunda|tercero|tercera|cuarto|cuarta|\d+\s*(?:°|º|ro|do|to|mo|vo|no|grade)|50[1-9]|60[1-9]|70[1-9]|80[1-9]|90[1-9]|100[1-9]|110[1-9]|(?:5|6|7|8|9|10|11)[.\-_][1-9]|en\s+\d+|de\s+\d+)\b.*/i;

  cleaned = cleaned.replace(cutPattern, '').trim();

  // Clean trailing and leading punctuation (commas, colons, hyphens, dots)
  cleaned = cleaned.replace(/^[,\-.:;]+|[,\-.:;]+$/g, '').trim();

  // 4. Validate if the remaining text is a valid student name (only letters, spaces, hyphens, apostrophes)
  if (/^[A-Za-zÁÉÍÓÚáéíóúñÑ\s\-']{2,45}$/.test(cleaned)) {
    const norm = normalizeTextServer(cleaned);
    const words = norm.split(/\s+/).filter(Boolean);

    // If all words are reserved keywords or invalid, reject
    const hasValidNameWord = words.some(w => !RESERVED_WORDS_SERVER.has(w) && w.length >= 2);
    const isSingleReserved = words.length === 1 && RESERVED_WORDS_SERVER.has(words[0]);

    if (hasValidNameWord && !isSingleReserved && cleaned.length >= 2) {
      return cleaned.toUpperCase();
    }
  }

  return undefined;
}

// Parse student message to extract name, grade, and question number
function parseStudentMessageText(
  message: string,
  existingProfile?: any
): { 
  name?: string; 
  grade?: number; 
  questionNumber?: number; 
  isIdentityMsg: boolean;
  isUnsupportedGrade: boolean;
  unsupportedGradeText?: string;
} {
  const unsupportedCheck = detectUnsupportedGradeServer(message);
  const detectedGrade = detectGradeFromTextServer(message);
  const detectedQuestion = detectQuestionNumberFromTextServer(message);
  const detectedName = detectStudentNameFromTextServer(message, existingProfile?.name);
  const rawName = detectedName || existingProfile?.name;
  const uppercaseName = rawName ? rawName.toUpperCase().trim() : undefined;

  const norm = normalizeTextServer(message);
  const isIdentityMsg = Boolean(
    detectedName ||
    detectedGrade !== undefined ||
    unsupportedCheck.isUnsupported ||
    norm.includes('grado') ||
    norm.includes('curso') ||
    norm.includes('pregunta') ||
    norm.includes('me llamo') ||
    norm.includes('soy') ||
    norm.includes('quinto') ||
    norm.includes('sexto') ||
    norm.includes('septimo') ||
    norm.includes('octavo') ||
    norm.includes('noveno') ||
    norm.includes('decimo') ||
    norm.includes('undecimo') ||
    norm.includes('once') ||
    norm.includes('primero') ||
    norm.includes('segundo') ||
    norm.includes('tercero') ||
    norm.includes('cuarto')
  );

  return {
    name: uppercaseName,
    grade: detectedGrade || (unsupportedCheck.isUnsupported ? undefined : existingProfile?.grade),
    questionNumber: detectedQuestion,
    isIdentityMsg,
    isUnsupportedGrade: unsupportedCheck.isUnsupported,
    unsupportedGradeText: unsupportedCheck.gradeText
  };
}

// Function to generate the structured institutional question presentation
function buildQuestionPresentationMessage(
  studentName: string,
  grade: number,
  q: any
): string {
  const sName = (studentName || 'ESTUDIANTE').toUpperCase().trim();
  const qNum = q.questionNumber || 1;
  const qTitle = q.title || `Ciencias Naturales Pregunta #${qNum}`;
  const comp = q.competency || 'Uso comprensivo del conocimiento científico';
  const compo = q.component || 'Entorno Físico / Entorno Vivo';
  const evidence = q.evidence || q.affirmation || q.standard || 'Explica fenómenos y aplica principios científicos.';
  const contextText = q.contextText || '';
  const statement = q.statement || '';

  const optA = q.options?.[0]?.text || 'Opción A';
  const optB = q.options?.[1]?.text || 'Opción B';
  const optC = q.options?.[2]?.text || 'Opción C';
  const optD = q.options?.[3]?.text || 'Opción D';

  return `🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ, TOLIMA*
*"Ciencia y Virtud: EL CAMINO HACIA UN FUTURO EXITOSO"*

¡Bienvenido(a), **${sName}**! He cargado tu cuadernillo de **CIENCIAS NATURALES** para **Grado ${grade}°** (20 Preguntas Oficiales ICFES).

⏱️ *TIEMPO DE ESTUDIO RIGUROSO: 15 MINUTOS POR PREGUNTA*
Trabaja en tu cuaderno de apuntes siguiendo los 6 pasos cognitivos antes de seleccionar tu respuesta.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔬 **PREGUNTA #${qNum}: ${qTitle.toUpperCase()}**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${contextText ? `
📋 **CONTEXTO CIENTÍFICO / EXPERIMENTO:**
${contextText}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━` : ''}

❓ **ENUNCIADO / PREGUNTA:**
${statement}

🔘 **OPCIONES DE RESPUESTA (ICFES):**
**A.** ${optA}
**B.** ${optB}
**C.** ${optC}
**D.** ${optD}

📊 **FICHA PEDAGÓGICA (ICFES):**
• **Componente:** ${compo}
• **Competencia:** ${comp}
• **Evidencia:** ${evidence}

📓 **RUTA EN TU CUADERNO (15 MINUTOS POR PREGUNTA):**
1. **Recordar (Nivel 1):** Registra título, variables, fórmulas y conceptos clave.
2. **Comprender (Nivel 2):** Explica el fenómeno con tus palabras y dibuja un esquema.
3. **Aplicar (Nivel 3):** Realiza cálculos o relaciones de causa-efecto en tu cuaderno.
4. **Analizar (Nivel 4):** Compara A, B, C, D y anota por qué descartas los distractores.
5. **Evaluar (Nivel 5):** Argumenta por qué la opción elegida es la científicamente válida.
6. **Crear (Nivel 6):** Plantea un experimento o reflexión ambiental en Ibagué o Tolima.

💬 **¿CÓMO DESEAS INTERACTUAR CON TU TUTOR SOCRÁTICO?**
1️⃣ Registrar variables y conceptos (Nivel 1: Recordar)
2️⃣ Explicar e ilustrar el fenómeno (Nivel 2: Comprender)
3️⃣ Realizar cálculos y sustentar (Nivel 3: Aplicar)
4️⃣ Comparar y descartar distractores (Nivel 4: Analizar)
5️⃣ Argumentar y defender tu respuesta (Nivel 5: Evaluar)
6️⃣ Proponer experimento o reflexión CTS (Nivel 6: Crear)
7️⃣ Solicitar una pista socrática orientadora

${sName}, ¿cuál de las 4 opciones (**A**, **B**, **C** o **D**) consideras correcta o qué paso de tu cuaderno revisamos primero?`;
}

// Helper function to build intelligent Socratic pedagogical responses even without API key
function buildFallbackSocraticResponse(
  message: string,
  studentProfile: any,
  currentQuestion: any
): string {
  const parsed = parseStudentMessageText(message, studentProfile);
  const studentName = (parsed.name || studentProfile?.name || 'ESTUDIANTE BOLIVARIANO').toUpperCase().trim();
  const grade = parsed.grade || studentProfile?.grade;
  const lowerMsg = message.toLowerCase().trim();

  // 0. Check if an unsupported grade was entered
  if (parsed.isUnsupportedGrade) {
    const gradeDesc = parsed.unsupportedGradeText || 'el grado ingresado';
    return `⚠️ *AVISO INSTITUCIONAL - ÁREA DE CIENCIAS NATURALES*
🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ, TOLIMA*

Estimado(a) estudiante, en el área de **CIENCIAS NATURALES** contamos con cuadernillos estructurados para los grados desde **5° (Quinto) hasta 11° (Undécimo)**.

🚫 *No existe material de estudio ni preguntas de Ciencias Naturales para ${gradeDesc}.*

Por favor, indícanos un grado válido entre **5° y 11°** para cargar tu cuadernillo oficial:

1️⃣ ¿Cuál es tu **Nombre completo**?
2️⃣ ¿En qué **Grado** estás? *(5°, 6°, 7°, 8°, 9°, 10°, 11°)*
3️⃣ ¿En qué **número de pregunta (1 a 20)** deseas iniciar?

💡 *Ejemplo:* 👉 *"Soy Valentina del grado 9 pregunta 1"*`;
  }

  // 1. Check if name or grade is missing
  if (!parsed.name && !studentProfile?.name && !grade) {
    return `🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ, TOLIMA*
*"Ciencia y Virtud: EL CAMINO HACIA UN FUTURO EXITOSO"*

¡Bienvenido, estudiante Bolivariano! 👋 Hoy entrenaremos el área de **CIENCIAS NATURALES** (Preparación Evaluar para Avanzar / Saber 11°).

Tu cuadernillo cuenta con un banco de **20 preguntas oficiales** con una ruta de aprendizaje de **15 minutos por pregunta** en tu cuaderno.

Para iniciar tu entrenamiento y cargar el cuadernillo adecuado:
1️⃣ ¿Cuál es tu **Nombre completo**?
2️⃣ ¿En qué **Grado** estás (5° a 11°)?
3️⃣ ¿En qué **número de pregunta (1 a 20)** deseas empezar hoy?`;
  }

  if (!parsed.name && !studentProfile?.name && grade) {
    return `🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ*

¡Excelente! Tenemos listo el cuadernillo oficial de **Grado ${grade}°** con sus 20 preguntas de Ciencias Naturales.

Para personalizar tu sesión y el registro de tus evidencias de aprendizaje:
👤 ¿Cuál es tu **Nombre completo**?`;
  }

  if ((parsed.name || studentProfile?.name) && !grade) {
    return `🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ*

¡Mucho gusto, **${studentName}**!

Para saber en qué cuadernillo de Ciencias Naturales vamos a trabajar (disponibles desde 5° hasta 11°):
🎓 ¿En qué **Grado** te encuentras (5° a 11°)?
¿Y en qué **número de pregunta (1 a 20)** deseas empezar?`;
  }

  // 2. If this is an onboarding / identity message or explicit question navigation
  if (parsed.isIdentityMsg || parsed.questionNumber || (currentQuestion && message.includes('NUMERO DE PREGUNTA'))) {
    if (currentQuestion) {
      return buildQuestionPresentationMessage(studentName, grade || 10, currentQuestion);
    }
  }

  if (!currentQuestion) {
    return `🏛️ *I.E. TÉCNICA SIMÓN BOLÍVAR - IBAGUÉ*

¡Bienvenido(a), **${studentName}**! Tu cuadernillo de Grado ${grade}° cuenta con **20 preguntas** de **CIENCIAS NATURALES**.

¿Con cuál número de pregunta (del 1 al 20) deseas iniciar? Escríbeme: *"Tutor, empezar en la pregunta 1"* para cargarla en pantalla y comenzar tus apuntes de 15 minutos en el cuaderno.`;
  }

  const q = currentQuestion;
  const qTitle = q.title || `Ciencias Naturales Pregunta #${q.questionNumber}`;
  const competency = q.competency || 'Uso comprensivo del conocimiento científico';
  const component = q.component || 'Entorno Físico / Entorno Vivo';

  // Detect if student selected an option (A, B, C, D)
  let selectedOption = '';
  if (
    lowerMsg.includes('opcion a') || 
    lowerMsg.includes('opción a') || 
    lowerMsg === 'a' || 
    lowerMsg.startsWith('a.') || 
    lowerMsg.startsWith('a)') || 
    lowerMsg.includes('elijo la a') ||
    lowerMsg.includes('respuesta a')
  ) {
    selectedOption = 'A';
  } else if (
    lowerMsg.includes('opcion b') || 
    lowerMsg.includes('opción b') || 
    lowerMsg === 'b' || 
    lowerMsg.startsWith('b.') || 
    lowerMsg.startsWith('b)') || 
    lowerMsg.includes('elijo la b') ||
    lowerMsg.includes('respuesta b')
  ) {
    selectedOption = 'B';
  } else if (
    lowerMsg.includes('opcion c') || 
    lowerMsg.includes('opción c') || 
    lowerMsg === 'c' || 
    lowerMsg.startsWith('c.') || 
    lowerMsg.startsWith('c)') || 
    lowerMsg.includes('elijo la c') ||
    lowerMsg.includes('respuesta c')
  ) {
    selectedOption = 'C';
  } else if (
    lowerMsg.includes('opcion d') || 
    lowerMsg.includes('opción d') || 
    lowerMsg === 'd' || 
    lowerMsg.startsWith('d.') || 
    lowerMsg.startsWith('d)') || 
    lowerMsg.includes('elijo la d') ||
    lowerMsg.includes('respuesta d')
  ) {
    selectedOption = 'D';
  }

  // Detect level actions or numbered chat actions
  const isAction1 = lowerMsg === '1' || lowerMsg.includes('1️⃣') || lowerMsg.includes('recordar') || lowerMsg.includes('datos') || lowerMsg.includes('variables') || lowerMsg.includes('conceptos');
  const isAction2 = lowerMsg === '2' || lowerMsg.includes('2️⃣') || lowerMsg.includes('comprender') || lowerMsg.includes('explicar') || lowerMsg.includes('esquema') || lowerMsg.includes('dibujo');
  const isAction3 = lowerMsg === '3' || lowerMsg.includes('3️⃣') || lowerMsg.includes('aplicar') || lowerMsg.includes('calculos') || lowerMsg.includes('cálculos') || lowerMsg.includes('leyes');
  const isAction4 = lowerMsg === '4' || lowerMsg.includes('4️⃣') || lowerMsg.includes('analizar') || lowerMsg.includes('descarte') || lowerMsg.includes('distractor') || lowerMsg.includes('trampa');
  const isAction5 = lowerMsg === '5' || lowerMsg.includes('5️⃣') || lowerMsg.includes('evaluar') || lowerMsg.includes('argumentar') || lowerMsg.includes('defender') || lowerMsg.includes('justificar');
  const isAction6 = lowerMsg === '6' || lowerMsg.includes('6️⃣') || lowerMsg.includes('crear') || lowerMsg.includes('experimento') || lowerMsg.includes('reflexion') || lowerMsg.includes('reflexión');
  const isAction7 = lowerMsg === '7' || lowerMsg.includes('7️⃣') || lowerMsg.includes('pista') || lowerMsg.includes('ayuda') || lowerMsg.includes('orientacion') || lowerMsg.includes('orientación');

  // Option evaluation response
  if (selectedOption) {
    const isCorrectChoice = selectedOption.toUpperCase() === q.correctLetter.toUpperCase();

    return `🏛️ **EVALUACIÓN Y SUSTENTACIÓN CIENTÍFICA (NIVEL 5)**

¡Excelente iniciativa, **${studentName}**! Has propuesto analizar la **Opción ${selectedOption}**.

🔬 **ANÁLISIS CONCEPTUAL Y COMPETENCIA:**
• **Componente:** ${component}
• **Competencia:** ${competency}
• **Principio científico:** ${q.standard || q.evidence || 'Aplicación de leyes y modelos científicos.'}

💡 **ORIENTACIÓN PARA TU CUADERNO:**
${
  isCorrectChoice 
    ? `${studentName}, tu análisis sobre la **Opción ${selectedOption}** es científicamente correcto y coherente con las leyes naturales evaluadas. Para completar tus 15 minutos de estudio, redacta en tu cuaderno la justificación completa: anota la ley o concepto que la respalda y describe por qué se descartan las otras tres opciones.`
    : `${studentName}, al evaluar la **Opción ${selectedOption}**, te invito a revisar los datos del enunciado. Pregúntate: ¿esta opción cumple con los principios de conservación y leyes científicas explicadas o confunde alguna variable? Compara nuevamente las opciones en tu cuaderno.`
}

📓 **TAREAS EN TU CUADERNO:**
1. **Evidencia científica:** Anota el concepto o cálculo que sustenta la respuesta correcta.
2. **Descarte de distractores (Nivel 4):** Escribe en 1 línea el error de las demás opciones.
3. **Creación (Nivel 6):** Plantea una aplicación práctica o reflexión CTS en Ibagué o el Tolima.

💬 **¿CÓMO DESEAS CONTINUAR TU DIÁLOGO?**
1️⃣ Registrar variables y conceptos (Recordar)
2️⃣ Explicar el fenómeno y hacer esquema (Comprender)
3️⃣ Realizar cálculos y sustentar (Aplicar)
4️⃣ Comparar y descartar distractores (Analizar)
5️⃣ Argumentar y defender tu opción (Evaluar)
6️⃣ Proponer experimento o reflexión (Crear)
7️⃣ Pedir una pista socrática orientadora`;
  }

  // 1. Level 1: Recordar
  if (isAction1) {
    return `🏛️ **FASE 1: RECORDAR (VARIABLES, CONCEPTOS Y DATOS CIENTÍFICOS)**

¡Excelente inicio, **${studentName}**! El primer paso para resolver una pregunta de Ciencias Naturales es registrar en tu cuaderno los datos, magnitudes y conceptos fundamentales.

🔬 **INFORMACIÓN CIENTÍFICA PARA TU CUADERNO:**
• **Componente:** ${component}
• **Competencia:** ${competency}
• **Enfoque conceptual:** Identificar qué magnitudes cambian, qué variables se mantienen constantes y cuáles principios teóricos rigen la situación.

📓 **REGISTRO EN TU CUADERNO DE CIENCIAS:**
✍️ *Anota en tu cuaderno de apuntes:*
1. **Título:** Pregunta #${q.questionNumber} - ${qTitle}
2. **Componente y tema:** (${component}).
3. **Datos y variables:** Registra las cantidades numéricas, unidades de medida y condiciones iniciales.
4. **Glosario:** Define 2 términos científicos clave del contexto.

💡 **IDEA GUÍA:**
${q.socraticHints?.recordar || 'Identifica las variables y los conceptos clave del enunciado.'}

${studentName}, cuando tengas estos datos en tu cuaderno, presiona **2️⃣** para explicar el fenómeno (Comprender) o dime qué opción (**A**, **B**, **C** o **D**) consideras correcta.`;
  }

  // 2. Level 2: Comprender
  if (isAction2) {
    return `🏛️ **FASE 2: COMPRENDER (EXPLICACIÓN DEL FENÓMENO Y ESQUEMA VISUAL)**

¡Muy bien, **${studentName}**! Comprender en ciencias significa ser capaz de explicar cómo y por qué ocurre un fenómeno natural utilizando tus propias palabras.

🔬 **ANÁLISIS DEL PROCESO:**
• **Fenómeno evaluado:** ¿Qué transformación biológica, química o física está ocurriendo?
• **Relación de variables:** ¿Qué ocurre con una variable cuando la otra aumenta o disminuye?

📓 **ACTIVIDAD DE COMPRENSIÓN EN TU CUADERNO:**
✍️ *Sintetiza e ilustra en tu cuaderno:*
1. **Explicación en tus palabras (2-3 renglones):** Describe el proceso observado.
2. **Esquema o diagrama visual:** Dibuja un esquema, gráfico de barras, ciclo biológico o diagrama de fuerzas representativo.
3. **Principio fundamental:** Escribe la ley científica que explica lo observado.

💡 **ORIENTACIÓN SOCRÁTICA:**
${q.socraticHints?.comprender || '¿Cómo explicarías este fenómeno a un compañero de clase con tus propias palabras?'}

${studentName}, una vez tengas tu esquema listo en el cuaderno, presiona **3️⃣** para realizar cálculos y relacionar leyes (Aplicar).`;
  }

  // 3. Level 3: Aplicar
  if (isAction3) {
    return `🏛️ **FASE 3: APLICAR (CÁLCULOS, LEYES Y RELACIONES CAUSA-EFECTO)**

¡Momento de aplicar el conocimiento científico, **${studentName}**! En esta fase ponemos a prueba las leyes físicas, estequiométricas o ecológicas para resolver el problema.

🔬 **FUNDAMENTO CIENTÍFICO:**
• Toda predicción o cálculo en ciencias se sustenta en leyes de conservación, ecuaciones de estado o modelos biológicos rigurosos.

📓 **REGISTRO EN TU CUADERNO:**
✍️ *Escribe en tu cuaderno:*
1. **Fórmula o relación lógica:** Anota la ecuación o principio correspondiente.
2. **Procedimiento:** Realiza el procedimiento paso a paso con sus unidades correspondientes.
3. **Resultado:** Deduce la consecuencia directa sobre el sistema en estudio.

💡 **PISTA CIENTÍFICA:**
${q.socraticHints?.aplicar || 'Aplica las leyes de conservación o relaciones de proporcionalidad entre las variables.'}

${studentName}, ¿qué resultado o relación dedujiste en tu cuaderno? Dime si te orienta hacia la opción **A**, **B**, **C** o **D**.`;
  }

  // 4. Level 4: Analizar
  if (isAction4) {
    return `🏛️ **FASE 4: ANALIZAR (DESCARTE JUSTIFICADO DE DISTRACTORES)**

¡Excelente ejercicio de análisis crítico, **${studentName}**! En las pruebas ICFES Saber de Ciencias Naturales, examinar cada opción te permite descubrir los errores conceptuales más frecuentes.

🔬 **ANÁLISIS DE DISTRACTORES EN CIENCIAS:**
• Los distractores suelen presentar: confusión entre causa y efecto, violaciones a leyes de conservación, lectura incorrecta de gráficas o conclusiones no respaldadas por los datos.

📓 **TABLA DE DESCARTE EN TU CUADERNO:**
✍️ *Escribe en tu cuaderno una razón para cada opción:*
• **Opción A:** ¿Por qué es científicamente válida o qué error contiene?
• **Opción B:** ¿Qué confusión teórica llevaría a marcarla?
• **Opción C:** ¿Qué principio físico o químico contradice?
• **Opción D:** ¿Por qué no responde con rigor a la pregunta?

💡 **PISTA PARA EL ANÁLISIS:**
${q.socraticHints?.analizar || 'Compara cada opción con las leyes científicas y detecta cuál contradice los datos experimentales.'}

${studentName}, ¿cuáles opciones descartaste y cuál confirmas como la opción verdadera (**A**, **B**, **C** o **D**)?`;
  }

  // 5. Level 5: Evaluar
  if (isAction5) {
    return `🏛️ **FASE 5: EVALUAR (ARGUMENTACIÓN Y JUICIO CIENTÍFICO)**

¡Momento de defender tu postura con rigor, **${studentName}**! La competencia científica exige evaluar la consistencia de afirmaciones frente a evidencias empíricas.

🔬 **ESTRUCTURA DE UN ARGUMENTO CIENTÍFICO SÓLIDO:**
• Un argumento en ciencias consta de: **Afirmación** (la opción elegida), **Evidencia empírica** (datos de la tabla/contexto) y **Justificación teórica** (ley o modelo explicativo).

📓 **REDACCIÓN EN TU CUADERNO:**
✍️ *Redacta en tu cuaderno tu sustentación formal:*
1. **Afirmación:** "Sostengo que la opción correcta es la [A/B/C/D] porque..."
2. **Sustentación teórica:** "De acuerdo con el principio/ley científica de..."
3. **Refutación:** "Las demás opciones son inválidas debido a que..."

${studentName}, ¿cómo defenderías esta respuesta ante tu docente de Ciencias Naturales? Escríbeme tu argumento en el chat.`;
  }

  // 6. Level 6: Crear
  if (isAction6) {
    return `🏛️ **FASE 6: CREAR (DISEÑO EXPERIMENTAL Y REFLEXIÓN CTS)**

¡El nivel más alto de dominio científico, **${studentName}**! Demuestras maestría cuando eres capaz de diseñar un nuevo experimento o proponer soluciones sostenibles para nuestro entorno.

🔬 **PRODUCCIÓN EN CONTEXTO TOLIMENSE / BOLIVARIANO:**
• Relaciona el conocimiento científico con problemáticas de Ibagué: el Río Combeima, la gestión de cuencas, la agricultura sostenible del arroz o la biodiversidad de los páramos del Tolima.

📓 **CREACIÓN EN TU CUADERNO:**
✍️ *Redacta en tu cuaderno:*
1. **Diseño experimental:** Plantea qué otra variable podrías medir para profundizar en esta investigación.
2. **Impacto socioambiental (CTS):** ¿Cómo ayuda este conocimiento a proteger el medio ambiente y mejorar la calidad de vida en nuestra región?

${studentName}, ¿qué propuesta experimental o reflexión ambiental redactaste en tu cuaderno?`;
  }

  // 7. Hint / Orientación socrática
  if (isAction7) {
    return `🏛️ **PISTA SOCRÁTICA ORIENTADORA - PREGUNTA #${q.questionNumber}**

¡Con gusto, **${studentName}**! Aquí tienes pistas para orientar tu análisis científico:

💡 **GUÍA DE ESTUDIO PARA TU CUADERNO:**
• **Pista Conceptual (Recordar):** ${q.socraticHints?.recordar || 'Revisa las variables y magnitudes dadas en el contexto.'}
• **Pista Teórica (Comprender):** ${q.socraticHints?.comprender || 'Identifica el fenómeno biológico, físico o químico principal.'}
• **Pista Analítica (Analizar):** ${q.socraticHints?.analizar || 'Compara las 4 opciones con las leyes de la ciencia y descarta incongruencias.'}

${studentName}, ¿cuál de las opciones (**A**, **B**, **C** o **D**) consideras correcta tras revisar estas pistas?`;
  }

  // General conversational message
  return `🏛️ **ORIENTACIÓN PEDAGÓGICA PERSONALIZADA**

¡Muy bien, **${studentName}**! Sigamos profundizando en esta pregunta de Ciencias Naturales con rigor y método científico.

🔬 **ASPECTOS CLAVE:**
• **Componente:** ${component}
• **Competencia:** ${competency}
• **Objetivo de estudio:** Consolidar tu comprensión científica mediante apuntes, esquemas y justificaciones en tu cuaderno.

💡 **PREGUNTA ORIENTADORA:**
${q.socraticHints?.analizar || '¿Qué evidencias del contexto te permiten validar una opción y descartar las otras tres?'}

💬 **OPCIONES DE DIÁLOGO:**
1️⃣ Registrar variables y conceptos (Recordar)
2️⃣ Explicar el fenómeno y hacer esquema (Comprender)
3️⃣ Realizar cálculos y sustentar (Aplicar)
4️⃣ Descartar distractores (Analizar)
5️⃣ Argumentar respuesta (Evaluar)
6️⃣ Proponer experimento / reflexión CTS (Crear)
7️⃣ Pedir pista socrática

${studentName}, ¿cuál de las opciones (**A**, **B**, **C** o **D**) consideras correcta y cómo la sustentas en tu cuaderno?`;
}

const CANDIDATE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
  'gemini-1.5-flash'
];

async function callGeminiWithResilience(
  ai: GoogleGenAI,
  contents: any[],
  systemInstruction: string
): Promise<string | null> {
  for (const model of CANDIDATE_MODELS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction,
            temperature: 0.65
          }
        });

        const text = response.text;
        if (text && text.trim().length > 0) {
          return text;
        }
      } catch (err: any) {
        const errMsg = err?.message || String(err);
        const isTransient = 
          errMsg.includes('503') || 
          errMsg.includes('high demand') || 
          errMsg.includes('UNAVAILABLE') || 
          errMsg.includes('429') || 
          errMsg.includes('ResourceExhausted') || 
          errMsg.includes('quota') ||
          errMsg.includes('fetch failed');

        console.warn(`[Gemini Resilient Engine] Model "${model}" (attempt ${attempt}/2) encountered status: ${errMsg.slice(0, 120)}`);

        if (attempt < 2 && isTransient) {
          await new Promise(resolve => setTimeout(resolve, attempt * 500 + Math.floor(Math.random() * 200)));
        } else {
          break;
        }
      }
    }
  }
  return null;
}

app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history, studentProfile, currentQuestion, imageBase64 } = req.body;
    const ai = getAIClient();

    const parsed = parseStudentMessageText(message, studentProfile);
    const studentName = (parsed.name || studentProfile?.name || '').toUpperCase().trim();
    const grade = parsed.grade || studentProfile?.grade;

    // 0. Unsupported Grade (outside 5°-11°): Immediately return institutional notice
    if (parsed.isUnsupportedGrade) {
      const unsupportedReply = buildFallbackSocraticResponse(message, studentProfile, currentQuestion);
      return res.json({ reply: unsupportedReply });
    }

    // 1. Missing Name or Grade: Insist on obtaining identity to know which booklet to study
    if (!studentName || !grade) {
      const askMissingReply = buildFallbackSocraticResponse(message, studentProfile, currentQuestion);
      return res.json({ reply: askMissingReply });
    }

    // 2. Onboarding / Question Presentation Message: Present the chosen question clearly
    if (parsed.isIdentityMsg || parsed.questionNumber || (currentQuestion && message.toLowerCase().includes('numero de pregunta'))) {
      if (currentQuestion) {
        const presentation = buildQuestionPresentationMessage(studentName, grade, currentQuestion);
        return res.json({ reply: presentation });
      }
    }

    let fullPrompt = '';
    if (studentProfile) {
      fullPrompt += `[ESTUDIANTE INSTITUCIONAL: Nombre="${studentName}", Grado=${grade}°, Bloque=${studentProfile.blockSolvedCount || 0}/4 preguntas]\n`;
    }
    if (currentQuestion) {
      fullPrompt += `[PREGUNTA ACTIVA #${currentQuestion.questionNumber} (Grado ${grade}°):
Título="${currentQuestion.title}"
Contexto / Experimento="${currentQuestion.contextText || ''}"
Enunciado / Pregunta="${currentQuestion.statement}"
Opciones: A="${currentQuestion.options[0]?.text}", B="${currentQuestion.options[1]?.text}", C="${currentQuestion.options[2]?.text}", D="${currentQuestion.options[3]?.text}"
Opción Correcta=${currentQuestion.correctOption} (${currentQuestion.correctLetter})
Competencia="${currentQuestion.competency}"
Componente="${currentQuestion.component}"
Estándar/Evidencia="${currentQuestion.evidence || currentQuestion.standard}"
Justificación Científica="${currentQuestion.justification}"
Pistas Socráticas: Recordar="${currentQuestion.socraticHints?.recordar}", Comprender="${currentQuestion.socraticHints?.comprender}", Aplicar="${currentQuestion.socraticHints?.aplicar}", Analizar="${currentQuestion.socraticHints?.analizar}"
]\n`;
    }
    fullPrompt += `[MENSAJE / RESPUESTA DEL ESTUDIANTE]: ${message}\n[INSTRUCCIÓN PEDAGÓGICA CLAVE]:
1. Habla directamente al estudiante (${studentName}) en segunda persona ("tú"). Escribe SIEMPRE su nombre en MAYÚSCULAS (${studentName}).
2. Sé muy EXPLICATIVO y SOCRÁTICO: Explica leyes, modelos científicos, relaciones causa-efecto y aporta ideas para que el estudiante reflexione y escriba en su CUADERNO.
3. Habla SIEMPRE de "cuaderno", NUNCA de "libreta".
4. REGLA DEL PÁRRAFO CORTO: Usa párrafos de máximo 2-3 líneas con viñetas limpias y emojis claros.
5. NO reveles la respuesta correcta directamente ni confirmes con 'correcto/incorrecto'; guía socráticamente.
6. NO cites nombres de metodologías teóricas (como Bloom); aplica directamente los verbos y fases de indagación científica.
7. Adapta la profundidad y el lenguaje al Grado ${grade}°.`;

    if (!ai) {
      const fallbackReply = buildFallbackSocraticResponse(message, { ...studentProfile, name: studentName, grade }, currentQuestion);
      return res.json({ reply: fallbackReply });
    }

    const contents: any[] = [];
    
    if (Array.isArray(history) && history.length > 0) {
      const recentHistory = history.slice(-6);
      for (const msg of recentHistory) {
        contents.push({
          role: msg.sender === 'student' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      }
    }

    const currentParts: any[] = [{ text: fullPrompt }];
    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      currentParts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    contents.push({
      role: 'user',
      parts: currentParts
    });

    const generatedReply = await callGeminiWithResilience(ai, contents, SYSTEM_INSTRUCTION);
    const reply = generatedReply || buildFallbackSocraticResponse(message, { ...studentProfile, name: studentName, grade }, currentQuestion);

    return res.json({ reply });
  } catch (error: any) {
    console.warn('Handling /api/chat error gracefully via institutional engine:', error?.message || error);
    const fallbackReply = buildFallbackSocraticResponse(req.body?.message || '', req.body?.studentProfile, req.body?.currentQuestion);
    return res.json({ reply: fallbackReply });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : undefined
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tutor Socrático Bolivariano - Ciencias Naturales server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
