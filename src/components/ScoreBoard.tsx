import React from 'react';
import { PlayerStats } from '../types';
import { Award, Zap, CheckCircle2, XCircle, Flame, BarChart3 } from 'lucide-react';

interface ScoreBoardProps {
  stats: PlayerStats;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ stats }) => {
  const total = stats.correctCount + stats.wrongCount;
  const accuracy = total > 0 ? Math.floor((stats.correctCount / total) * 100) : 0;

  // Render list of correct vs total answers
  return (
    <div id="narratology-scoreboard" className="w-full glass-panel p-5 rounded-2xl space-y-5">
      <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
        <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-400" /> Marcador Académico
        </h3>
        <span className="text-[9px] font-mono text-slate-600">LIVE_METERS</span>
      </div>

      {/* Puntaje Principal - Tematizado como Immersive UI */}
      <div>
        <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 text-left">Puntaje Total</h4>
        <div className="text-5xl font-black text-white italic tracking-tighter text-left flex items-baseline select-none">
          {stats.score.toLocaleString()}
          <span className="text-xl text-amber-550 ml-1 font-semibold not-italic">pts</span>
        </div>
      </div>

      {/* Racha / Streak Especialmente Diseñado */}
      <div className="flex justify-between items-center bg-blue-500/10 p-3.5 rounded-xl border border-blue-500/20">
        <span className="text-xs font-bold text-blue-400 tracking-tight uppercase">STREAK ACTUAL</span>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => {
            const active = i < stats.streak;
            return (
              <div 
                key={i} 
                className={`w-2 h-4 rounded-sm transition-all duration-300 ${
                  active 
                    ? 'bg-amber-500 shadow-sm shadow-amber-500' 
                    : 'bg-slate-800'
                }`} 
              />
            );
          })}
        </div>
        <span className="text-xl font-extrabold text-amber-400 font-mono">x{stats.streak}</span>
      </div>

      {/* Precisión y Detalle */}
      <div className="glass-card p-4.5 space-y-3.5 rounded-xl">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400 font-medium">Precisión de Análisis</span>
          <span className="text-amber-400 font-black font-mono text-sm">{accuracy}%</span>
        </div>

        {/* Detalle de Aciertos/Fallas con barras */}
        <div className="space-y-3 pt-1 border-t border-slate-800/50">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Correctas</span>
              <span className="font-mono font-bold text-emerald-400">{stats.correctCount}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${total > 0 ? (stats.correctCount / total) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1"><XCircle className="w-3.5 h-3.5 text-rose-500" /> Falladas</span>
              <span className="font-mono font-bold text-rose-400">{stats.wrongCount}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${total > 0 ? (stats.wrongCount / total) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
