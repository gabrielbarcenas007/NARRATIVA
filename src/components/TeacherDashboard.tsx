import React from 'react';
import { HistoryEntry, PlayerStats } from '../types';
import { 
  Users, BarChart2, AlertTriangle, TrendingUp, RotateCcw, 
  FileText, Lightbulb, Check, X, ShieldAlert, GraduationCap 
} from 'lucide-react';

interface TeacherDashboardProps {
  stats: PlayerStats;
  history: HistoryEntry[];
  onReset: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ stats, history, onReset }) => {
  const total = history.length;
  const correct = history.filter(h => h.isCorrect).length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  // Clasificar fallas y aciertos por categoría académica
  const categorySummary: Record<string, { correct: number; total: number }> = {
    "La Voz": { correct: 0, total: 0 },
    "Focalización": { correct: 0, total: 0 },
    "Niveles": { correct: 0, total: 0 },
    "Tiempo": { correct: 0, total: 0 },
    "Análisis Pro": { correct: 0, total: 0 }
  };

  history.forEach(h => {
    let internalCat = "Análisis Pro";
    if (h.conceptualCategory === "narrador") internalCat = "La Voz";
    else if (h.conceptualCategory === "focalizacion") internalCat = "Focalización";
    else if (h.conceptualCategory === "niveles") internalCat = "Niveles";
    else if (h.conceptualCategory === "tiempo") internalCat = "Tiempo";

    if (categorySummary[internalCat]) {
      categorySummary[internalCat].total += 1;
      if (h.isCorrect) {
        categorySummary[internalCat].correct += 1;
      }
    }
  });

  // Encontrar la categoría pedagógica más vulnerable (mayor porcentaje de fallos)
  let weakestCategory = "Ninguna identificada aún";
  let maxFailRate = -1;

  Object.entries(categorySummary).forEach(([cat, s]) => {
    if (s.total > 0) {
      const failRate = (s.total - s.correct) / s.total;
      if (failRate > maxFailRate && failRate > 0) {
        maxFailRate = failRate;
        weakestCategory = cat;
      }
    }
  });

  // Recomendación pedagógica automática
  const getPedagogicalAdvice = (cat: string) => {
    switch (cat) {
      case "La Voz":
        return "Los estudiantes muestran confusión diferenciando entre Narrador Homodiegético y Autodiegético. Se recomienda repasar la diferencia formal respecto al grado de implicación del personaje en el núcleo dramático de la diégesis (p. ej., Watson contra Sherlock Holmes).";
      case "Focalización":
        return "Existe dificultad con la distinción genettiana entre Modo (¿quién ve?) y Voz (¿quién habla?). Sugiera a la clase repasar los tres tipos de focalización (Cero, Interna y Externa) enfatizando que el narrador en primera persona puede utilizar focalización de cámara externa.";
      case "Niveles":
        return "Se detectan fallas al clasificar la Metalepsis (la transgresión voluntaria de los niveles narrativos). Se aconseja analizar relatos speculares o metalépticos como 'Continuidad de los parques' de Cortázar o las notas paratextuales transgresoras.";
      case "Tiempo":
        return "Dificultad regulando frecuencias temporales (singulativo, iterativo y repetitivo) y velocidades de la duración (Elipsis TR=0 vs Pausa TH=0). Realice un taller práctico comparando rutinas descritas en una sola oración.";
      case "Análisis Pro":
        return "Hay debilidades aplicando conceptos a fragmentos reales (tales como Rulfo, Fuentes o García Márquez). Se aconseja ejercitar el modelado clínico de fragmentos literarios en grupo antes de jugar individualmente.";
      default:
        return "Los datos reflejan un progreso óptimo y equilibrado. Los niveles de dificultad adaptativa han mitigado las lagunas mediante preguntas de remediación automática. ¡Excelente desempeño grupal!";
    }
  };

  const adviceText = getPedagogicalAdvice(weakestCategory);

  return (
    <div id="teacher-dashboard-view" className="w-full space-y-6 animate-in fade-in duration-300">
      
      {/* Banner Superior Docente */}
      <div className="bg-gradient-to-r from-blue-950 to-[#0c1a30] border-2 border-amber-500/30 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white leading-tight">Módulo de Diagnóstico Docente</h2>
            <p className="text-slate-400 text-xs mt-0.5">Analítica pedagógica agregada del desempeño del estudiante en tiempo real.</p>
          </div>
        </div>

        <button
          id="reset-session-btn"
          onClick={onReset}
          className="bg-slate-800 hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 border border-slate-700 hover:border-rose-500/40 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Sesión Académica
        </button>
      </div>

      {/* Tarjetas de Indicadores Clave */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Precisión Global */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:border-white/20">
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/15 animate-pulse">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-550 font-bold uppercase tracking-wider">Precisión General</div>
            <div className="text-2xl font-black text-white">{accuracy}%</div>
            <div className="text-[9px] text-slate-400 mt-0.5">{correct} aciertos de {total} intentos</div>
          </div>
        </div>

        {/* Nivel Actual Alcanzado */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:border-white/20">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/15">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-550 font-bold uppercase tracking-wider">Rango Actual</div>
            <div className="text-2xl font-black text-white">{stats.rank}</div>
            <div className="text-[9px] text-amber-500 mt-0.5 font-semibold">Total: {stats.score} PTS</div>
          </div>
        </div>

        {/* Concepto Más Fallado */}
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 col-span-1 sm:col-span-2 transition-all duration-300 hover:scale-[1.01] hover:-translate-y-0.5 hover:border-white/20">
          <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/15 shrink-0 animate-pulse">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] text-slate-550 font-bold uppercase tracking-wider">Concepto Crítico de la Clase</div>
            <div className="text-lg font-black text-white truncate uppercase">{weakestCategory}</div>
            <div className="text-[9px] text-slate-400 mt-0.5 leading-none">Categoría narratológica con mayor rezago general.</div>
          </div>
        </div>
      </div>

      {/* Recomendación y Diagnóstico Detallado */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recomendación Pedagógica (2/3 de ancho) */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <Lightbulb className="w-4.5 h-4.5 text-amber-400" /> Prescripción y Consejos Pedagógicos
          </h3>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex gap-3.5">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg h-fit border border-amber-500/15">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-amber-400 font-bold uppercase tracking-wider">Diagnóstico IA en Base a Fallos:</span>
              <p className="text-xs text-slate-300 leading-relaxed text-balance">
                {adviceText}
              </p>
            </div>
          </div>

          {/* Desglose por categoría */}
          <div className="space-y-3 pt-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase font-black tracking-widest leading-none">Desempeño Narratológico por Bloque Temático:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
              {Object.entries(categorySummary).map(([cat, info]) => {
                const catAcc = info.total > 0 ? Math.round((info.correct / info.total) * 100) : 100;
                return (
                  <div key={cat} className="bg-slate-950/30 border border-slate-800 p-3 rounded-xl flex flex-col justify-between">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-300">{cat}</span>
                      <span className={`font-mono font-bold ${info.total > 0 ? (catAcc >= 70 ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-600'}`}>
                        {info.total > 0 ? `${catAcc}%` : 'N/A'}
                      </span>
                    </div>
                    
                    {/* Progress Bar Mini */}
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-2">
                      <div 
                        className={`h-full rounded-full transition-all duration-500
                          ${catAcc >= 75 ? 'bg-emerald-500' : catAcc >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${info.total > 0 ? catAcc : 0}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-slate-500 mt-1 font-mono">{info.correct} de {info.total} correctas</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Log del Motor Adaptativo */}
        <div className="glass-panel p-5 rounded-2xl space-y-3 flex flex-col justify-between min-h-[350px]">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <ShieldAlert className="w-4.5 h-4.5 text-blue-400" /> Trazabilidad del Filtro Adaptativo
            </h3>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal">
              A continuación se mapea la bitácora activa del motor de dificultad adaptativa.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[300px] mt-2.5 pr-1 space-y-2 scrollbar-thin scrollbar-thumb-slate-800 text-xs">
            {history.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center py-10">
                <FileText className="w-8 h-8 opacity-40 mb-2" />
                <span className="text-[10px] uppercase font-mono tracking-widest">Sin registros activos</span>
                <span className="text-[9px] mt-0.5">Juega preguntas para registrar trazas adaptativas.</span>
              </div>
            ) : (
              history.slice(0, 10).map((h, index) => (
                <div key={h.id} className="bg-slate-950/70 border border-slate-900 p-2.5 rounded-xl space-y-1 text-[11px]">
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-slate-500">Intento #{total - index}</span>
                    <span className={`text-[9px] font-bold px-1 py-0.2 rounded
                      ${h.isCorrect ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
                      {h.isCorrect ? 'CORRECTO' : 'FALLO'}
                    </span>
                  </div>
                  <p className="text-slate-300 line-clamp-1 font-medium">{h.questionText}</p>
                  
                  <div className="text-[9px] text-slate-400 font-medium flex items-center justify-between pt-0.5 border-t border-slate-900 font-mono">
                    <span>{h.category}</span>
                    <span className="text-blue-400">{h.adaptiveAction}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Historial Detallado Completo */}
      <div className="glass-panel p-5 rounded-2xl space-y-3">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
          <FileText className="w-4.5 h-4.5 text-indigo-400" /> Historial de Respuestas del Estudiante
        </h3>

        {history.length === 0 ? (
          <p className="text-slate-500 text-xs py-10 text-center font-mono uppercase tracking-widest">No hay eventos para auditar</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 px-3">Pregunta</th>
                  <th className="pb-3 px-3">Categoría</th>
                  <th className="pb-3 px-3">Valor</th>
                  <th className="pb-3 px-3">Tu Respuesta</th>
                  <th className="pb-3 px-3">Respuesta Correcta</th>
                  <th className="pb-3 px-3">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={h.id} className="border-b border-slate-800/60 hover:bg-slate-800/10 transition-colors">
                    <td className="py-2.5 px-3 max-w-[220px] truncate" title={h.questionText}>{h.questionText}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-400">{h.category}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-amber-400">{h.value} pts</td>
                    <td className="py-2.5 px-3 max-w-[140px] truncate font-medium" title={h.selectedAnswer}>
                      {h.selectedAnswer === "__TIME_OUT__" ? (
                        <span className="text-rose-400 font-bold font-mono text-[10px] bg-rose-500/10 px-1.5 py-0.5 rounded">TIME_OUT</span>
                      ) : (
                        h.selectedAnswer
                      )}
                    </td>
                    <td className="py-2.5 px-3 max-w-[140px] truncate text-slate-400 font-medium" title={h.correctAnswer}>{h.correctAnswer}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1
                        ${h.isCorrect 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/35' 
                          : 'bg-rose-950 text-rose-300 border border-rose-500/35'}`}
                      >
                        {h.isCorrect ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        {h.isCorrect ? 'CORRECTO' : 'FALLO'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
