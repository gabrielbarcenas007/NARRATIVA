import React from 'react';
import { Achievement } from '../types';
import * as Icons from 'lucide-react';

interface AchievementSystemProps {
  achievements: Achievement[];
}

export const AchievementSystem: React.FC<AchievementSystemProps> = ({ achievements }) => {
  // Función para renderizar el icono correspondiente dinámicamente
  const renderIcon = (iconName: string, isUnlocked: boolean) => {
    // Resolver componente de Lucide por nombre de string de forma dinámica
    const IconComponent = (Icons as any)[iconName] || Icons.Award;
    const colorClass = isUnlocked 
      ? "text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]" 
      : "text-slate-500 opacity-60";

    return <IconComponent className={`w-5 h-5 ${colorClass}`} />;
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div id="narratology-achievements" className="w-full glass-panel p-5 rounded-2xl space-y-4">
      <div className="flex justify-between items-center border-b border-slate-800/80 pb-2">
        <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
          <Icons.Trophy className="w-4 h-4 text-amber-500" /> Logros Desbloqueados
        </h3>
        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
          {unlockedCount} / {achievements.length}
        </span>
      </div>

      {/* Lista de Logros */}
      <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700">
        {achievements.map((ach) => (
          <div 
            key={ach.id}
            className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-300 relative overflow-hidden
              ${ach.unlocked 
                ? 'bg-amber-950/20 border-amber-500/30 font-medium' 
                : 'glass-card border-slate-800/10'
              }`}
          >
            {/* Indicador brillante para logros desbloqueados */}
            {ach.unlocked && (
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500" />
            )}

            {/* Contenedor del Icono */}
            <div className={`p-2 rounded-lg border flex items-center justify-center
              ${ach.unlocked 
                ? 'bg-amber-950/40 border-amber-500/40' 
                : 'bg-slate-900 border-slate-800'
              }`}
            >
              {renderIcon(ach.icon, ach.unlocked)}
            </div>

            {/* Contenido */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className={`text-xs font-bold truncate ${ach.unlocked ? 'text-white' : 'text-slate-500'}`}>
                  {ach.title}
                </h4>
                {ach.unlocked ? (
                  <span className="text-[9px] text-amber-500 font-bold uppercase tracking-wider bg-amber-500/10 px-1 rounded">Desbloqueado</span>
                ) : (
                  <span className="text-[9px] text-slate-600 font-mono tracking-wider">{ach.condition}</span>
                )}
              </div>
              <p className={`text-[10px] mt-0.5 leading-snug ${ach.unlocked ? 'text-slate-300' : 'text-slate-600'}`}>
                {ach.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
