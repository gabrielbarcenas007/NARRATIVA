import React from 'react';
import { PlayerRank } from '../types';
import { Award, GraduationCap, Star, ShieldCheck } from 'lucide-react';

interface ProgressBarProps {
  score: number;
  rank: PlayerRank;
  adaptiveLevel: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ score, rank, adaptiveLevel }) => {
  // Configuración de rangos para la barra
  let minScore = 0;
  let maxScore = 500;
  let nextRank = "Analista";
  let icon = <GraduationCap className="w-5 h-5 text-blue-400" />;

  if (rank === "Analista") {
    minScore = 500;
    maxScore = 1200;
    nextRank = "Experto";
    icon = <Star className="w-5 h-5 text-amber-400" />;
  } else if (rank === "Experto") {
    minScore = 1200;
    maxScore = 2000;
    nextRank = "Maestro Genette";
    icon = <ShieldCheck className="w-5 h-5 text-yellow-400" />;
  } else if (rank === "Maestro Genette") {
    minScore = 2000;
    maxScore = 5000; // Cap visual sugerido
    nextRank = "¡Clímax Teórico!";
    icon = <Award className="w-5 h-5 text-emerald-400" />;
  }

  const range = maxScore - minScore;
  const progressInSegment = Math.max(0, score - minScore);
  const percentage = rank === "Maestro Genette" 
    ? 100 
    : Math.min(100, Math.floor((progressInSegment / range) * 100));

  // Obtener color adaptativo
  const getLevelBadgeColor = (lvl: number) => {
    if (lvl === 1) return "bg-green-950/40 text-green-400 border-green-500/35";
    if (lvl <= 2) return "bg-blue-950/40 text-blue-400 border-blue-500/35";
    if (lvl === 3) return "bg-indigo-950/40 text-indigo-400 border-indigo-500/35";
    if (lvl === 4) return "bg-orange-950/40 text-orange-400 border-orange-500/35";
    return "bg-rose-950/40 text-rose-400 border-rose-500/35 animate-pulse";
  };

  const getLevelLabel = (lvl: number) => {
    if (lvl === 1) return "Nivel de Soporte / Ayuda";
    if (lvl === 2) return "Desafío Estándar";
    if (lvl === 3) return "Análisis Crítico Avanzado";
    if (lvl === 4) return "Dificultad Profesional";
    return "¡Rango Genette Absoluto!";
  };

  return (
    <div id="narratology-progress-bar" className="w-full glass-panel p-4 md:p-5 rounded-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl glass-card flex items-center justify-center">
            {icon}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Rango Narratológico</span>
              <span className="bg-amber-400/15 text-amber-400 border border-amber-500/20 text-[10px] px-1.5 py-0.5 rounded font-black tracking-normal">GENETTE PRO</span>
            </div>
            <h2 className="text-xl font-black text-white leading-tight mt-0.5">{rank}</h2>
          </div>
        </div>

        <div className="flex flex-col items-end md:items-end sm:items-start text-right md:-mt-1 sm:mt-1">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">Motor Adaptativo:</span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${getLevelBadgeColor(adaptiveLevel)}`}>
              {getLevelLabel(adaptiveLevel)}
            </span>
          </div>
          <p className="text-slate-400 text-[11px] mt-1">
            {rank === "Maestro Genette" 
              ? "Has alcanzado la cima del análisis narrativo" 
              : `Faltan ${maxScore - score} pts para rango ${nextRank}`}
          </p>
        </div>
      </div>

      {/* La Barra Física */}
      <div className="w-full bg-slate-950/70 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-amber-500 rounded-full transition-all duration-1000 ease-out relative"
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/40 animate-pulse rounded-full" />
        </div>
      </div>

      <div className="flex justify-between items-center mt-2.5 text-[11px] text-slate-500 font-mono">
        <span>{minScore} PTS</span>
        <span className="text-slate-400 font-bold font-sans">{percentage}% DE PROGRESO DE NIVEL</span>
        <span>{rank === "Maestro Genette" ? "∞" : `${maxScore} PTS`}</span>
      </div>
    </div>
  );
};
