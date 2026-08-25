import React, { useState } from 'react';
import { Question } from '../types';
import { ZoomIn, ZoomOut, RotateCcw, Grid, Maximize2, BookOpen, Layers } from 'lucide-react';

interface QuestionDiagramProps {
  question: Question;
  className?: string;
  inChatBubble?: boolean;
  onOpenCuaderno?: () => void;
}

export const QuestionDiagram: React.FC<QuestionDiagramProps> = ({
  question,
  className = '',
  inChatBubble = false,
  onOpenCuaderno
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  if (question.diagramType === 'none') {
    return null;
  }

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(prev => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(prev => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(1);
  };

  const toggleGrid = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowGrid(prev => !prev);
  };

  // Render diagram based on scientific component / question metadata
  const renderSvgContent = () => {
    const lowerTitle = (question.title || '').toLowerCase();
    const lowerContext = (question.contextText || '').toLowerCase();
    const lowerComp = (question.component || '').toLowerCase();
    const grade = question.grade;
    const qNum = question.questionNumber;

    // 1. FOTOSÍNTESIS Y RESPIRACIÓN CELULAR / BIOENERGÉTICA
    if (lowerTitle.includes('fotosíntesis') || lowerTitle.includes('fotosintesis') || lowerContext.includes('cloroplasto') || lowerTitle.includes('célula vegetal')) {
      return (
        <svg viewBox="0 0 580 210" className="w-full h-auto max-h-60">
          <rect width="580" height="210" fill="#f0fdf4" rx="8" />
          <rect x="10" y="8" width="560" height="26" fill="#15803d" rx="5" />
          <text x="290" y="25" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
            🌿 ESQUEMA BIOENERGÉTICO: FOTOSÍNTESIS CLOROPLÁSTICA
          </text>

          {/* Entradas Izquierda */}
          <g transform="translate(25, 45)">
            <rect width="140" height="135" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" rx="6" />
            <text x="70" y="20" fill="#166534" fontSize="9.5" fontWeight="bold" textAnchor="middle">REACTIVOS / ENTRADA</text>
            <text x="70" y="48" fontSize="20" textAnchor="middle">☀️ 💧 💨</text>
            <text x="15" y="75" fill="#166534" fontSize="8.5">• Luz Solar (Fotones)</text>
            <text x="15" y="92" fill="#0284c7" fontSize="8.5">• Agua (H₂O) de raíz</text>
            <text x="15" y="109" fill="#475569" fontSize="8.5">• CO₂ (Estomas)</text>
            <rect x="10" y="118" width="120" height="12" fill="#dcfce7" rx="2" />
            <text x="70" y="127" fill="#15803d" fontSize="7" fontWeight="bold" textAnchor="middle">Energía Lumínica</text>
          </g>

          {/* Centro: Cloroplasto y Tilacoides */}
          <g transform="translate(195, 45)">
            <ellipse cx="95" cy="67" rx="85" ry="60" fill="#22c55e" fillOpacity="0.25" stroke="#16a34a" strokeWidth="2.5" />
            <text x="95" y="32" fill="#14532d" fontSize="10" fontWeight="extrabold" textAnchor="middle">CLOROPLASTO</text>
            
            {/* Tilacoides apilados (Grana) */}
            <rect x="40" y="46" width="35" height="8" rx="3" fill="#15803d" />
            <rect x="40" y="56" width="35" height="8" rx="3" fill="#15803d" />
            <rect x="40" y="66" width="35" height="8" rx="3" fill="#15803d" />
            <text x="57" y="86" fill="#14532d" fontSize="7.5" fontStyle="italic" textAnchor="middle">Fase Clara</text>

            {/* Estroma (Ciclo de Calvin) */}
            <circle cx="130" cy="62" r="20" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="3,2" />
            <text x="130" y="66" fill="#713f12" fontSize="7.5" fontWeight="bold" textAnchor="middle">Calvin</text>
            <text x="130" y="96" fill="#14532d" fontSize="7.5" fontStyle="italic" textAnchor="middle">Fase Oscura</text>
            
            <text x="95" y="120" fill="#166534" fontSize="8" fontWeight="bold" textAnchor="middle">
              6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
            </text>
          </g>

          {/* Salidas Derecha */}
          <g transform="translate(415, 45)">
            <rect width="140" height="135" fill="#ffffff" stroke="#86efac" strokeWidth="1.5" rx="6" />
            <text x="70" y="20" fill="#166534" fontSize="9.5" fontWeight="bold" textAnchor="middle">PRODUCTOS / SALIDA</text>
            <text x="70" y="48" fontSize="20" textAnchor="middle">🍎 💨 ✨</text>
            <text x="15" y="75" fill="#15803d" fontSize="8.5">• Glucosa (C₆H₁₂O₆)</text>
            <text x="15" y="92" fill="#0284c7" fontSize="8.5">• Oxígeno (O₂) al aire</text>
            <text x="15" y="109" fill="#d97706" fontSize="8.5">• ATP (Energía celular)</text>
            <rect x="10" y="118" width="120" height="12" fill="#dcfce7" rx="2" />
            <text x="70" y="127" fill="#15803d" fontSize="7" fontWeight="bold" textAnchor="middle">Energía Química Almacenada</text>
          </g>
        </svg>
      );
    }

    // 2. CONSERVACIÓN DE LA MASA / REACCIONES QUÍMICAS (LAVOISIER & ESTEQUIOMETRÍA)
    if (lowerComp.includes('químic') || lowerComp.includes('quimic') || lowerTitle.includes('reacción') || lowerTitle.includes('estequiometría') || lowerTitle.includes('lavoisier') || lowerTitle.includes('combustión')) {
      return (
        <svg viewBox="0 0 580 200" className="w-full h-auto max-h-56">
          <rect width="580" height="200" fill="#f8fafc" rx="8" />
          <rect x="10" y="8" width="560" height="24" fill="#0f766e" rx="4" />
          <text x="290" y="24" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">
            ⚖️ LEY DE CONSERVACIÓN DE LA MATERIA: BALANCE ESTEQUIOMÉTRICO
          </text>

          {/* Reactivos */}
          <g transform="translate(25, 42)">
            <rect width="210" height="135" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" rx="6" />
            <text x="105" y="20" fill="#1e40af" fontSize="9.5" fontWeight="bold" textAnchor="middle">REACTIVOS (ESTADO INICIAL)</text>
            
            {/* Moléculas representadas */}
            <circle cx="60" cy="55" r="14" fill="#ef4444" />
            <text x="60" y="60" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">C</text>
            <circle cx="95" cy="55" r="12" fill="#3b82f6" />
            <circle cx="120" cy="55" r="12" fill="#3b82f6" />
            <text x="107" y="60" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">O₂</text>
            
            <text x="15" y="90" fill="#1e40af" fontSize="8.5">Masa total de reactivos = 44 g</text>
            <text x="15" y="106" fill="#475569" fontSize="8">1 mol C (12g) + 1 mol O₂ (32g)</text>
            <rect x="15" y="116" width="180" height="14" fill="#dbeafe" rx="3" />
            <text x="105" y="126" fill="#1d4ed8" fontSize="7.5" fontWeight="bold" textAnchor="middle">Número de átomos se conserva</text>
          </g>

          {/* Flecha de transformación con catalizador / calor */}
          <g transform="translate(245, 90)">
            <line x1="0" y1="15" x2="80" y2="15" stroke="#0d9488" strokeWidth="4" />
            <polygon points="80,8 95,15 80,22" fill="#0d9488" />
            <text x="45" y="8" fill="#d97706" fontSize="9" fontWeight="bold" textAnchor="middle">🔥 Δ (Calor)</text>
            <text x="45" y="32" fill="#0f766e" fontSize="7.5" textAnchor="middle">Ruptura / Enlace</text>
          </g>

          {/* Productos */}
          <g transform="translate(345, 42)">
            <rect width="210" height="135" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" rx="6" />
            <text x="105" y="20" fill="#166534" fontSize="9.5" fontWeight="bold" textAnchor="middle">PRODUCTOS (ESTADO FINAL)</text>
            
            {/* Molécula CO2 unida */}
            <circle cx="85" cy="55" r="12" fill="#3b82f6" />
            <circle cx="105" cy="55" r="14" fill="#ef4444" />
            <circle cx="125" cy="55" r="12" fill="#3b82f6" />
            <text x="105" y="60" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">CO₂</text>

            <text x="15" y="90" fill="#166534" fontSize="8.5">Masa total de productos = 44 g</text>
            <text x="15" y="106" fill="#475569" fontSize="8">1 mol CO₂ (Dióxido de carbono)</text>
            <rect x="15" y="116" width="180" height="14" fill="#dcfce7" rx="3" />
            <text x="105" y="126" fill="#15803d" fontSize="7.5" fontWeight="bold" textAnchor="middle">Masa Reactivos = Masa Productos</text>
          </g>
        </svg>
      );
    }

    // 3. FÍSICA: MECÁNICA, CINEMÁTICA Y LEYES DE NEWTON
    if (lowerComp.includes('físic') || lowerComp.includes('fisic') || lowerTitle.includes('newton') || lowerTitle.includes('fuerza') || lowerTitle.includes('cinemática') || lowerTitle.includes('plano inclinado')) {
      return (
        <svg viewBox="0 0 580 200" className="w-full h-auto max-h-56">
          <rect width="580" height="200" fill="#f8fafc" rx="8" />
          <rect x="10" y="8" width="560" height="24" fill="#1e3a8a" rx="4" />
          <text x="290" y="24" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">
            ⚙️ DINÁMICA CLÁSICA: DIAGRAMA DE CUERPO LIBRE (SEGUNDA LEY DE NEWTON: F = m·a)
          </text>

          {/* Plano y Bloque */}
          <g transform="translate(60, 45)">
            {/* Superficie */}
            <line x1="0" y1="120" x2="260" y2="120" stroke="#475569" strokeWidth="4" />
            <line x1="10" y1="120" x2="0" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="40" y1="120" x2="30" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="70" y1="120" x2="60" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="100" y1="120" x2="90" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="130" y1="120" x2="120" y2="130" stroke="#94a3b8" strokeWidth="2" />
            <line x1="160" y1="120" x2="150" y2="130" stroke="#94a3b8" strokeWidth="2" />

            {/* Masa m */}
            <rect x="90" y="60" width="70" height="60" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" rx="4" />
            <text x="125" y="95" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">m</text>

            {/* Vector Fuerza Normal (Arriba) */}
            <line x1="125" y1="60" x2="125" y2="15" stroke="#10b981" strokeWidth="3" />
            <polygon points="120,20 125,8 130,20" fill="#10b981" />
            <text x="135" y="20" fill="#065f46" fontSize="10" fontWeight="bold">N (Normal)</text>

            {/* Vector Peso P = mg (Abajo) */}
            <line x1="125" y1="120" x2="125" y2="155" stroke="#ef4444" strokeWidth="3" />
            <polygon points="120,150 125,160 130,150" fill="#ef4444" />
            <text x="135" y="155" fill="#991b1b" fontSize="10" fontWeight="bold">P = m·g (Peso)</text>

            {/* Vector Fuerza Aplicada F (Derecha) */}
            <line x1="160" y1="90" x2="225" y2="90" stroke="#f59e0b" strokeWidth="3" />
            <polygon points="220,85 235,90 220,95" fill="#f59e0b" />
            <text x="200" y="80" fill="#92400e" fontSize="10" fontWeight="bold">F_aplicada</text>

            {/* Vector Fricción f_r (Izquierda) */}
            <line x1="90" y1="115" x2="45" y2="115" stroke="#64748b" strokeWidth="2.5" />
            <polygon points="50,110 38,115 50,120" fill="#64748b" />
            <text x="40" y="105" fill="#334155" fontSize="8.5" fontWeight="bold">f_r (Fricción)</text>
          </g>

          {/* Panel de Ecuaciones y Análisis */}
          <g transform="translate(355, 42)">
            <rect width="200" height="135" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" rx="6" />
            <text x="100" y="20" fill="#1e293b" fontSize="9.5" fontWeight="bold" textAnchor="middle">ANÁLISIS DE FUERZAS</text>
            
            <text x="12" y="42" fill="#1e293b" fontSize="8.5">Eje Y (Vertical): ΣF_y = 0</text>
            <text x="18" y="56" fill="#10b981" fontSize="8 font-bold">N - m·g = 0  →  N = m·g</text>

            <text x="12" y="78" fill="#1e293b" fontSize="8.5">Eje X (Horizontal): ΣF_x = m·a</text>
            <text x="18" y="92" fill="#d97706" fontSize="8 font-bold">F - f_r = m·a</text>

            <rect x="10" y="106" width="180" height="20" fill="#e2e8f0" rx="3" />
            <text x="100" y="120" fill="#0f172a" fontSize="7.5" fontWeight="bold" textAnchor="middle">
              Aceleración: a = (F - f_r) / m
            </text>
          </g>
        </svg>
      );
    }

    // 4. CIENCIA, TECNOLOGÍA Y SOCIEDAD (CTS) & CUENCA DEL RÍO COMBEIMA / TOLIMA
    if (lowerComp.includes('cts') || lowerTitle.includes('combeima') || lowerTitle.includes('ambiental') || lowerTitle.includes('energía') || lowerTitle.includes('renovable') || lowerTitle.includes('solar')) {
      return (
        <svg viewBox="0 0 580 200" className="w-full h-auto max-h-56">
          <rect width="580" height="200" fill="#f0fdfa" rx="8" />
          <rect x="10" y="8" width="560" height="24" fill="#0d9488" rx="4" />
          <text x="290" y="24" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">
            💧 MATRIZ CTS: GESTIÓN DE CUENCA HÍDRICA Y TRANSICIÓN ENERGÉTICA EN EL TOLIMA
          </text>

          <g transform="translate(20, 42)">
            {/* Cuenca Alta Combeima / Páramo */}
            <rect x="0" y="0" width="165" height="135" fill="#ffffff" stroke="#99f6e4" strokeWidth="1.5" rx="6" />
            <text x="82" y="18" fill="#0f766e" fontSize="9" fontWeight="bold" textAnchor="middle">1. PÁRAMO & CUENCA ALTA</text>
            <text x="82" y="46" fontSize="20" textAnchor="middle">🏔️ 💧 🌿</text>
            <text x="10" y="72" fill="#115e59" fontSize="8">• Regulación hídrica natural</text>
            <text x="10" y="88" fill="#115e59" fontSize="8">• Cobertura vegetal (Frailejones)</text>
            <text x="10" y="104" fill="#115e59" fontSize="8">• Retención de humedad y suelo</text>
            <rect x="8" y="114" width="149" height="14" fill="#ccfbf1" rx="2" />
            <text x="82" y="124" fill="#0f766e" fontSize="7" fontWeight="bold" textAnchor="middle">Servicio Ecosistémico Vital</text>
          </g>

          <g transform="translate(205, 42)">
            {/* Impactos Antrópicos */}
            <rect x="0" y="0" width="170" height="135" fill="#fef2f2" stroke="#fecaca" strokeWidth="1.5" rx="6" />
            <text x="85" y="18" fill="#991b1b" fontSize="9" fontWeight="bold" textAnchor="middle">2. IMPACTO ANTRÓPICO</text>
            <text x="85" y="46" fontSize="20" textAnchor="middle">🚜 🏭 ⚠️</text>
            <text x="10" y="72" fill="#991b1b" fontSize="8">• Deforestación en laderas</text>
            <text x="10" y="88" fill="#991b1b" fontSize="8">• Pérdida de infiltración del agua</text>
            <text x="10" y="104" fill="#991b1b" fontSize="8">• Riesgo de turbidez y crecientes</text>
            <rect x="8" y="114" width="154" height="14" fill="#fee2e2" rx="2" />
            <text x="85" y="124" fill="#b91c1c" fontSize="7" fontWeight="bold" textAnchor="middle">Desestabilización del suelo</text>
          </g>

          <g transform="translate(395, 42)">
            {/* Solución Tecnológica Sostenible */}
            <rect x="0" y="0" width="165" height="135" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.5" rx="6" />
            <text x="82" y="18" fill="#166534" fontSize="9" fontWeight="bold" textAnchor="middle">3. SOLUCIÓN CTS SOSTENIBLE</text>
            <text x="82" y="46" fontSize="20" textAnchor="middle">☀️ 🌲 🛡️</text>
            <text x="10" y="72" fill="#15803d" fontSize="8">• Reforestación con especies nativas</text>
            <text x="10" y="88" fill="#15803d" fontSize="8">• Monitoreo hidrometeorológico</text>
            <text x="10" y="104" fill="#15803d" fontSize="8">• Matriz solar y agroecología</text>
            <rect x="8" y="114" width="149" height="14" fill="#dcfce7" rx="2" />
            <text x="82" y="124" fill="#15803d" fontSize="7" fontWeight="bold" textAnchor="middle">Sostenibilidad e Identidad Tolimense</text>
          </g>
        </svg>
      );
    }

    // 5. GENÉTICA, HERENCIA MENDELIANA Y ADN
    if (lowerTitle.includes('genética') || lowerTitle.includes('genetica') || lowerTitle.includes('adn') || lowerTitle.includes('punnett') || lowerTitle.includes('cruzamiento')) {
      return (
        <svg viewBox="0 0 580 200" className="w-full h-auto max-h-56">
          <rect width="580" height="200" fill="#fdf4ff" rx="8" />
          <rect x="10" y="8" width="560" height="24" fill="#86198f" rx="4" />
          <text x="290" y="24" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">
            🧬 HERENCIA BIOLÓGICA: CUADRO DE PUNNETT Y FRECUENCIAS GENOTÍPICAS
          </text>

          {/* Cuadro de Punnett */}
          <g transform="translate(50, 42)">
            <rect width="200" height="135" fill="#ffffff" stroke="#f0abfc" strokeWidth="1.5" rx="6" />
            <text x="100" y="20" fill="#701a75" fontSize="9.5" fontWeight="bold" textAnchor="middle">CRUCE MONOHÍBRIDO (Aa × Aa)</text>
            
            {/* Matriz 2x2 */}
            <rect x="70" y="35" width="50" height="40" fill="#fae8ff" stroke="#d946ef" />
            <text x="95" y="60" fill="#701a75" fontSize="14" fontWeight="extrabold" textAnchor="middle">AA</text>

            <rect x="125" y="35" width="50" height="40" fill="#fdf4ff" stroke="#d946ef" />
            <text x="150" y="60" fill="#701a75" fontSize="14" fontWeight="extrabold" textAnchor="middle">Aa</text>

            <rect x="70" y="80" width="50" height="40" fill="#fdf4ff" stroke="#d946ef" />
            <text x="95" y="105" fill="#701a75" fontSize="14" fontWeight="extrabold" textAnchor="middle">Aa</text>

            <rect x="125" y="80" width="50" height="40" fill="#fbcfe8" stroke="#d946ef" />
            <text x="150" y="105" fill="#831843" fontSize="14" fontWeight="extrabold" textAnchor="middle">aa</text>

            {/* Gametos Parentales */}
            <text x="45" y="60" fill="#701a75" fontSize="14" fontWeight="bold">A</text>
            <text x="45" y="105" fill="#701a75" fontSize="14" fontWeight="bold">a</text>
            <text x="95" y="30" fill="#701a75" fontSize="14" fontWeight="bold" textAnchor="middle">A</text>
            <text x="150" y="30" fill="#701a75" fontSize="14" fontWeight="bold" textAnchor="middle">a</text>
          </g>

          {/* Proporciones Genotípicas y Fenotípicas */}
          <g transform="translate(280, 42)">
            <rect width="250" height="135" fill="#ffffff" stroke="#f5d0fe" strokeWidth="1.5" rx="6" />
            <text x="125" y="20" fill="#701a75" fontSize="9.5" fontWeight="bold" textAnchor="middle">PROPORCIONES ESTADÍSTICAS</text>
            
            <text x="15" y="44" fill="#701a75" fontSize="9" fontWeight="bold">Proporción Genotípica (1:2:1):</text>
            <text x="25" y="58" fill="#475569" fontSize="8.5">• 25% Homocigoto Dominante (AA)</text>
            <text x="25" y="72" fill="#475569" fontSize="8.5">• 50% Heterocigoto (Aa)</text>
            <text x="25" y="86" fill="#831843" fontSize="8.5">• 25% Homocigoto Recesivo (aa)</text>

            <rect x="15" y="98" width="220" height="26" fill="#fae8ff" rx="4" />
            <text x="125" y="110" fill="#701a75" fontSize="8" fontWeight="bold" textAnchor="middle">
              Proporción Fenotípica (3:1):
            </text>
            <text x="125" y="121" fill="#701a75" fontSize="7.5" textAnchor="middle">
              75% Rasgo Dominante | 25% Rasgo Recesivo
            </text>
          </g>
        </svg>
      );
    }

    // 6. FICHA INSTITUCIONAL DE CIENCIAS NATURALES (PREDETERMINADA)
    return (
      <svg viewBox="0 0 540 180" className="w-full h-auto max-h-56">
        <rect width="540" height="180" fill="#f8fafc" rx="8" />
        <rect x="10" y="10" width="520" height="160" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

        <rect x="10" y="10" width="520" height="28" fill="#1e3a8a" rx="6" />
        <text x="270" y="28" fill="#ffffff" fontSize="10.5" fontWeight="bold" textAnchor="middle">
          🏛️ I.E. TÉCNICA SIMÓN BOLÍVAR - FICHA CIENTÍFICA ICFES EVALUAR PARA AVANZAR
        </text>

        <g transform="translate(25, 48)">
          <rect x="0" y="0" width="235" height="108" fill="#eff6ff" rx="6" stroke="#bfdbfe" strokeWidth="1.5" />
          <text x="12" y="20" fill="#1e40af" fontSize="9.5" fontWeight="bold">🔬 COMPONENTE CIENTÍFICO:</text>
          <text x="12" y="36" fill="#1e293b" fontSize="9" fontWeight="semibold">{question.component}</text>
          
          <text x="12" y="60" fill="#1e40af" fontSize="9.5" fontWeight="bold">🎯 COMPETENCIA EVALUADA:</text>
          <text x="12" y="76" fill="#1e293b" fontSize="8.5" fontWeight="semibold">
            {question.competency.length > 45 ? question.competency.slice(0, 43) + '...' : question.competency}
          </text>
          <text x="12" y="96" fill="#64748b" fontSize="7.5" fontStyle="italic">Grado {question.grade}° • ICFES Saber 11°</text>

          <rect x="250" y="0" width="235" height="108" fill="#f0fdf4" rx="6" stroke="#bbf7d0" strokeWidth="1.5" />
          <text x="262" y="20" fill="#15803d" fontSize="9.5" fontWeight="bold">📓 RUTA EN TU CUADERNO:</text>
          <text x="262" y="40" fill="#166534" fontSize="8.5">• Nivel 1: Registrar variables y conceptos</text>
          <text x="262" y="58" fill="#166534" fontSize="8.5">• Nivel 2: Explicar fenómeno con esquema</text>
          <text x="262" y="76" fill="#166534" fontSize="8.5">• Nivel 3: Aplicar leyes y realizar cálculos</text>
          <text x="262" y="94" fill="#166534" fontSize="8.5">• Nivel 4: Descartar distractores con rigor</text>
        </g>
      </svg>
    );
  };

  return (
    <div className={`bg-white rounded-xl border border-blue-200 shadow-sm overflow-hidden my-2 ${className}`}>
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-[#1a365d] to-[#2b4c7e] text-white px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <Layers className="w-4 h-4 text-amber-300 shrink-0" />
          <div className="min-w-0">
            <h4 className="text-xs font-bold truncate leading-tight">
              Figura / Diagrama Científico - Pregunta #{question.questionNumber}
            </h4>
            <p className="text-[10px] text-blue-200 truncate leading-tight">
              Grado {question.grade}° • {question.component}
            </p>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={handleZoomOut}
            className="p-1 rounded bg-blue-900/80 hover:bg-blue-800 text-blue-100 text-xs transition-colors"
            title="Alejar (-)"
            aria-label="Alejar"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={handleResetZoom}
            className="px-1.5 py-0.5 rounded bg-blue-900/80 hover:bg-blue-800 text-blue-100 text-[10px] font-mono font-bold transition-colors"
            title="Restablecer escala (100%)"
          >
            {Math.round(zoomLevel * 100)}%
          </button>

          <button
            onClick={handleZoomIn}
            className="p-1 rounded bg-blue-900/80 hover:bg-blue-800 text-blue-100 text-xs transition-colors"
            title="Acercar (+)"
            aria-label="Acercar"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleGrid}
            className={`p-1 rounded text-xs transition-colors ${
              showGrid ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-blue-900/80 text-blue-100 hover:bg-blue-800'
            }`}
            title="Activar/desactivar cuadrícula de guía"
            aria-label="Cuadrícula"
          >
            <Grid className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="p-1 rounded bg-blue-900/80 hover:bg-blue-800 text-blue-100 text-xs transition-colors"
            title="Ver en pantalla completa para copiar en el cuaderno"
            aria-label="Ampliar"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Canvas Container with Zoom & Optional Grid */}
      <div className="relative p-2 sm:p-3 bg-slate-50 flex items-center justify-center overflow-auto min-h-[160px]">
        {showGrid && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />
        )}

        <div 
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
          className="transition-transform duration-150 w-full flex items-center justify-center"
        >
          {renderSvgContent()}
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-blue-50/90 border-t border-blue-200/80 px-2.5 py-1.5 flex items-center justify-between text-[11px] gap-2 max-w-full overflow-hidden">
        <span className="text-blue-950 font-semibold flex items-center gap-1 min-w-0 truncate">
          <BookOpen className="w-3.5 h-3.5 text-blue-700 shrink-0" />
          <span className="truncate">Registra este esquema en tu cuaderno para la Fase 2 (Comprender).</span>
        </span>

        {onOpenCuaderno && (
          <button
            onClick={onOpenCuaderno}
            className="px-2 py-0.5 rounded bg-blue-700 hover:bg-blue-800 text-white font-bold text-[10px] shrink-0 transition-colors shadow-xs"
          >
            Abrir Cuaderno
          </button>
        )}
      </div>

      {/* Fullscreen Inspection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-[#1a365d] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-sm sm:text-base">
                  Ampliación Vectorial - Pregunta #{question.questionNumber}: {question.title}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-blue-900/80 hover:bg-blue-800 text-white font-bold text-sm"
              >
                ✕ Cerrar
              </button>
            </div>

            <div className="p-6 bg-slate-100 flex-1 overflow-auto flex items-center justify-center">
              <div className="w-full max-w-2xl bg-white p-4 rounded-xl shadow-md border border-slate-200">
                {renderSvgContent()}
              </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-200 flex items-center justify-between">
              <p className="text-xs text-gray-600">
                💡 Utiliza este recurso visual para analizar las relaciones y variables en tu cuaderno de ciencias.
              </p>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-[#1a365d] hover:bg-blue-900 text-white text-xs font-bold rounded-lg transition-colors"
              >
                Volver a la Pregunta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
