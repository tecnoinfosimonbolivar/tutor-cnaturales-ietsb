// Banco Oficial de Preguntas ICFES Evaluar para Avanzar / Saber 11° (Grados 5° a 11°)
// Institución Educativa Técnica Simón Bolívar - Ibagué, Tolima
// Área: CIENCIAS NATURALES (Entorno Vivo, Entorno Físico, CTS e Indagación)
import { Question } from '../types';
import { OFFICIAL_GRADE_5 } from './officialQuestionsGrade5';
import { OFFICIAL_GRADE_6 } from './officialQuestionsGrade6';
import { OFFICIAL_GRADE_7 } from './officialQuestionsGrade7';
import { OFFICIAL_GRADE_8 } from './officialQuestionsGrade8';
import { OFFICIAL_GRADE_9 } from './officialQuestionsGrade9';
import { OFFICIAL_GRADE_10 } from './officialQuestionsGrade10';
import { OFFICIAL_GRADE_11 } from './officialQuestionsGrade11';

// Mapa de preguntas oficiales ICFES de Ciencias Naturales (Grados 5° a 11°)
// Exactamente 20 preguntas oficiales por grado = 140 preguntas oficiales ICFES
export const OFFICIAL_QUESTIONS_MAP: Record<number, Question[]> = {
  5: OFFICIAL_GRADE_5,
  6: OFFICIAL_GRADE_6,
  7: OFFICIAL_GRADE_7,
  8: OFFICIAL_GRADE_8,
  9: OFFICIAL_GRADE_9,
  10: OFFICIAL_GRADE_10,
  11: OFFICIAL_GRADE_11
};

export const GRADES_AVAILABLE = [5, 6, 7, 8, 9, 10, 11];

// Obtiene una pregunta oficial por grado y número de pregunta (1 a 20)
export function getQuestionForGradeAndNumber(grade: number, questionNumber: number): Question {
  const targetGrade = (grade >= 5 && grade <= 11) ? grade : 5;
  const gradeQuestions = OFFICIAL_QUESTIONS_MAP[targetGrade] || OFFICIAL_GRADE_5;
  const found = gradeQuestions.find(q => q.questionNumber === questionNumber);
  
  if (found) return found;

  // Fallback si no coincide el número exacto
  return gradeQuestions[(questionNumber - 1) % gradeQuestions.length] || gradeQuestions[0];
}

// Obtiene la lista completa de las 20 preguntas oficiales de un grado
export function getGradeQuestionsList(grade: number): Question[] {
  const targetGrade = (grade >= 5 && grade <= 11) ? grade : 5;
  return OFFICIAL_QUESTIONS_MAP[targetGrade] || OFFICIAL_GRADE_5;
}

export const COMPETENCIES_INFO = {
  primaria_secundaria: [
    {
      title: '1. Uso comprensivo del conocimiento científico',
      desc: 'Capacidad para comprender y usar conceptos, teorías y modelos de las ciencias en la solución de problemas y explicación de fenómenos naturales.'
    },
    {
      title: '2. Explicación de fenómenos',
      desc: 'Capacidad para construir explicaciones, razones y argumentos científicos coherentes sobre fenómenos, cambios y relaciones en la naturaleza.'
    },
    {
      title: '3. Indagación',
      desc: 'Capacidad para plantear preguntas, formular hipótesis, diseñar experimentos, interpretar tablas/gráficas de datos y contrastar evidencias empíricas.'
    },
    {
      title: '4. Ciencia, Tecnología y Sociedad (CTS)',
      desc: 'Capacidad para reflexionar sobre los impactos ambientales, tecnológicos, éticos y sociales del conocimiento científico en el entorno local y global.'
    }
  ],
  media: [
    {
      title: '1. Uso comprensivo del conocimiento científico (Física, Química, Biología)',
      desc: 'Modelación matemática, estequiometría, termodinámica, cinemática, electromagnetismo, genética molecular y bioenergética celular.'
    },
    {
      title: '2. Explicación de fenómenos complejos y leyes naturales',
      desc: 'Formulación de modelos explicativos integradores, predicción de equilibrios químicos y mecánicos, y leyes de conservación.'
    },
    {
      title: '3. Indagación y metodología científica experimental',
      desc: 'Control riguroso de variables dependientes/independientes, análisis estadístico de datos, calibración de errores y diseño de protocolos.'
    },
    {
      title: '4. Ciencia, Tecnología y Sociedad (CTS) y Bioética',
      desc: 'Evaluación de matrices de transición energética, cambio climático global, biotecnología genómica y bioética ambiental.'
    }
  ]
};
