import React from 'react';
import { categories, questionsDatabase } from '../data/questions';
import { PlayerStats, Question } from '../types';
import { HelpCircle, Lock, CheckCircle } from 'lucide-react';

interface GameBoardProps {
  stats: PlayerStats;
  getAdaptiveQuestion: (category: string, value: number) => Question;
  onSelectQuestion: (question: Question) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ stats, getAdaptiveQuestion, onSelectQuestion }) => {
  const rowValues = [100, 200, 300, 400, 500];

  // Determinar si una casilla específica ya fue respondida
  // verificando si alguna de las variaciones (easy, medium, hard) se encuentra en answeredIds
  const isSlotAnswered = (category: string, value: number): boolean => {
    const entry = questionsDatabase[category]?.[value];
    if (!entry) return false;
    return (
      stats.answeredIds.includes(entry.easy.id) ||
      stats.answeredIds.includes(entry.medium.id) ||
      stats.answeredIds.includes(entry.hard.id)
    );
  };

  return (
    <div className="w-full glass-panel p-4 md:p-6 rounded-2xl space-y-4">
      <div className="flex justify-between items-center px-1">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-1.5">
            <HelpCircle className="w-5 h-5 text-amber-400 animate-pulse" /> Tablero Narratológico Gérard Genette
          </h3>
          <p className="text-slate-400 text-xs mt-0.5">Selecciona una categoría y puntaje. Las preguntas se adaptarán a tu nivel de racha.</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <div className="w-3 h-3 bg-blue-800 border border-blue-500 rounded" /> Disponible
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <div className="w-3 h-3 bg-slate-800/40 border border-slate-700 opacity-30 rounded" /> Resuelto
          </div>
        </div>
      </div>

      {/* Contenedor con overflow horizontal para pantallas móviles */}
      <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700">
        <div className="grid grid-cols-5 gap-3 md:gap-4 min-w-[760px]">
          {/* Cabeceras de categorías */}
          {categories.map((cat, colIdx) => (
            <div 
              key={cat} 
              className="bg-blue-900/40 text-amber-400 px-3 py-3 rounded-t-lg border-b-2 border-amber-500 text-center flex flex-col items-center justify-center min-h-[72px] relative overflow-hidden"
              id={`category-header-${colIdx}`}
            >
              <span className="text-[10px] font-mono text-amber-400/60 font-bold uppercase tracking-widest leading-none mb-1">Cat. {colIdx + 1}</span>
              <span className="text-xs md:text-sm font-black leading-tight tracking-tight uppercase select-none">{cat}</span>
            </div>
          ))}

          {/* Grilla de preguntas por fila de valor */}
          {rowValues.map((val) => {
            return categories.map((cat, catIdx) => {
              const answered = isSlotAnswered(cat, val);
              
              // Resolver la pregunta adaptativa dinámicamente según la racha para mostrar info o poder hacer click
              let activeQuestion: Question | null = null;
              try {
                activeQuestion = getAdaptiveQuestion(cat, val);
              } catch (e) {}

              return (
                <button
                  key={`${cat}-${val}`}
                  id={`jeopardy-cell-${catIdx}-${val}`}
                  disabled={answered || !activeQuestion}
                  onClick={() => activeQuestion && onSelectQuestion(activeQuestion)}
                  className={`relative aspect-video rounded-xl flex flex-col items-center justify-center transition-all duration-300 group
                    ${answered 
                      ? 'bg-slate-800/20 border border-slate-700/30 text-slate-600 opacity-30 cursor-not-allowed' 
                      : 'glass-card glass-card-hover text-amber-400 hover:text-amber-300 cursor-pointer'
                    }`}
                >
                  {answered ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-slate-600 font-bold line-through text-lg">{val}</span>
                    </div>
                  ) : (
                    <>
                      {/* Puntaje en grande */}
                      <span className="text-xl md:text-2xl font-black tracking-tighter italic">{val}</span>
                      
                      {/* Mini indicador adaptativo de nivel de dificultad */}
                      <div className="absolute bottom-1.5 right-1.5 flex gap-0.5">
                        {Array.from({ length: activeQuestion?.difficulty || 3 }).map((_, i) => (
                          <div 
                            key={i} 
                            className="w-1.5 h-1.5 rounded-full bg-amber-450 group-hover:bg-amber-300" 
                          />
                        ))}
                      </div>

                      {/* Hover Overlay de Dificultad */}
                      <span className="absolute top-1 left-2 opacity-0 group-hover:opacity-100 text-[8px] font-mono text-amber-300/80 uppercase transition-opacity duration-300">
                        Dif. {activeQuestion?.difficulty}
                      </span>
                    </>
                  )}
                </button>
              );
            });
          })}
        </div>
      </div>
    </div>
  );
};
