import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';
import { Clock, HelpCircle, AlertCircle, Check, X, ArrowRight } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  onSubmitAnswer: (question: Question, selectedOption: string) => boolean;
  onClose: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSubmitAnswer, onClose }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(35); // 35 segundos para leer y pensar
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Cuenta regresiva progresiva
  useEffect(() => {
    if (hasSubmitted) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Autoenvío como respuesta incorrecta por expiración de tiempo
          handleSelectOption("__TIME_OUT__");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [hasSubmitted]);

  const handleSelectOption = (option: string) => {
    if (hasSubmitted) return;
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setSelected(option);
    setHasSubmitted(true);
    
    // Evaluar enviándolo al estado global del juego
    const correct = onSubmitAnswer(question, option);
    setIsCorrect(correct);
  };

  const getDifficultyBadge = (diff: number) => {
    if (diff <= 1) return { label: "Remediación (Fácil)", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25" };
    if (diff === 2) return { label: "Nivel Estándar", color: "text-blue-400 bg-blue-500/10 border-blue-500/25" };
    if (diff === 3) return { label: "Reto Académico", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25" };
    if (diff === 4) return { label: "Análisis Profesor", color: "text-orange-400 bg-orange-500/10 border-orange-500/25" };
    return { label: "Prestigio Genette (Máxima)", color: "text-red-400 bg-red-500/10 border-red-500/25 animate-pulse" };
  };

  const badgeConfig = getDifficultyBadge(question.difficulty);

  return (
    <div id="active-question-card" className="fixed inset-0 z-50 overflow-y-auto bg-[#0a192f]/95 backdrop-blur-md flex items-center justify-center p-4">
      {/* Caja modal - Glassmorphism */}
      <div 
        id="question-card-modal"
        className="w-full max-w-2xl bg-gradient-to-b from-[#0e1f3d]/90 to-slate-900/95 backdrop-blur-[16px] border border-white/15 rounded-3xl shadow-2xl overflow-hidden relative shadow-black/80"
      >
        {/* Cabecera / Progreso de tiempo */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-800">
          <div 
            className={`h-full transition-all duration-1000 ease-linear
              ${timeLeft > 15 ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-red-500'}`}
            style={{ width: `${(timeLeft / 35) * 100}%` }}
          />
        </div>

        {/* Datos Superiores del Meta-Relato */}
        <div className="px-6 pt-6 pb-4 flex flex-wrap justify-between items-center gap-3 border-b border-slate-800">
          <div className="flex flex-col">
            <span className="text-amber-400 text-xs font-mono tracking-widest uppercase">{question.category}</span>
            <span className="text-white text-base font-black tracking-tight">{question.value} PUNTOS</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Dificultad Dinámica */}
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badgeConfig.color}`}>
              {badgeConfig.label}
            </span>

            {/* Temporizador */}
            {!hasSubmitted && (
              <div className="flex items-center gap-1.5 text-xs font-mono bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full text-slate-300">
                <Clock className={`w-3.5 h-3.5 ${timeLeft <= 10 ? 'text-red-500 animate-spin' : 'text-blue-400'}`} />
                <span className={timeLeft <= 10 ? 'text-red-400 font-bold' : ''}>{timeLeft}s</span>
              </div>
            )}
          </div>
        </div>

        {/* El Enunciado / Fragmento Narratológico */}
        <div className="px-6 py-6 md:py-8 text-center space-y-4">
          <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-1">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg md:text-xl font-bold text-slate-100 max-w-xl mx-auto leading-relaxed">
            {question.question}
          </h2>
        </div>

        {/* Las 4 Opciones de Kahoot / Jeopardy */}
        <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((opt, index) => {
            const isSelected = selected === opt;
            const isCorrectAnswer = opt === question.correctAnswer;
            
            // Colores correspondientes del botón según el estado
            let btnClass = "glass-card text-slate-200 cursor-pointer hover:bg-slate-800/40 border border-white/15 hover:border-white/30";
            let checkIcon = null;

            if (hasSubmitted) {
              if (isCorrectAnswer) {
                // El correcto siempre se muestra verde brillante
                btnClass = "bg-emerald-950/60 text-emerald-300 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.25)] font-bold";
                checkIcon = <Check className="w-5 h-5 text-emerald-400 shrink-0" />;
              } else if (isSelected) {
                // Si el usuario seleccionó este y es incorrecto, se muestra rojo
                btnClass = "bg-rose-950/60 text-rose-300 border-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.25)]";
                checkIcon = <X className="w-5 h-5 text-rose-400 shrink-0" />;
              } else {
                // De lo contrario se oscurece
                btnClass = "bg-slate-950 text-slate-600 border-slate-900 opacity-40 cursor-not-allowed";
              }
            }

            // Letra prefijo: A, B, C, D
            const letter = String.fromCharCode(65 + index);

            return (
              <button
                key={opt}
                id={`option-button-${letter}`}
                disabled={hasSubmitted}
                onClick={() => handleSelectOption(opt)}
                className={`w-full p-4 rounded-xl border flex items-center gap-3 transition-all duration-200 text-left text-sm md:text-base ${btnClass}`}
              >
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0
                  ${hasSubmitted 
                    ? (isCorrectAnswer ? 'bg-emerald-500 text-slate-950' : isSelected ? 'bg-rose-500 text-white' : 'bg-slate-900 text-slate-700')
                    : 'bg-slate-800 text-amber-400 group-hover:bg-slate-700'
                  }`}
                >
                  {letter}
                </span>

                <span className="flex-1 font-medium">{opt}</span>
                {checkIcon}
              </button>
            );
          })}
        </div>

        {/* El Feedback Pedagógico (Aparece al responder o terminarse el tiempo) */}
        {hasSubmitted && (
          <div className="bg-slate-900/90 border-t border-slate-800 p-6 space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-2.5">
              {selected === "__TIME_OUT__" ? (
                <>
                  <AlertCircle className="w-5 h-5 text-red-500 animate-bounce" />
                  <span className="text-sm font-black text-red-400 uppercase tracking-wider">¡TIEMPO AGOTADO! (-{Math.floor(question.value * 0.5)} pts)</span>
                </>
              ) : isCorrect ? (
                <>
                  <div className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-slate-950 font-black" />
                  </div>
                  <span className="text-sm font-black text-emerald-400 uppercase tracking-widest">¡RESPUESTA CORRECTA! (+{question.value} pts)</span>
                </>
              ) : (
                <>
                  <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 text-white font-black" />
                  </div>
                  <span className="text-sm font-black text-rose-400 uppercase tracking-widest">¡RESPUESTA INCORRECTA! (-{Math.floor(question.value * 0.5)} pts)</span>
                </>
              )}
            </div>

            <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Explicación Académica (Gérad Genette):</span>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed mt-1">
                {question.explanation}
              </p>
            </div>

            <div className="flex justify-end pt-1">
              <button
                id="continue-button-question"
                onClick={onClose}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-2.5 rounded-xl font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Volver al Tablero <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
