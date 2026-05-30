import { useState } from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import { GameBoard } from './components/GameBoard';
import { ProgressBar } from './components/ProgressBar';
import { ScoreBoard } from './components/ScoreBoard';
import { AchievementSystem } from './components/AchievementSystem';
import { QuestionCard } from './components/QuestionCard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { Question } from './types';
import { 
  GraduationCap, HelpCircle, LayoutDashboard, Trophy, Sparkles, 
  RefreshCw, Award, Volume2, ShieldCheck, Star 
} from 'lucide-react';
import { playSound } from './utils/audio';

export default function App() {
  const {
    stats,
    history,
    achievements,
    getAdaptiveQuestion,
    submitAnswer,
    resetGame,
  } = useGameLogic();

  // Vista activa: 'game' (Estudiante) o 'teacher' (Docente)
  const [activeTab, setActiveTab] = useState<'game' | 'teacher'>('game');
  
  // Pregunta activa bajo cuestionamiento
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);

  // Selector de pestaña con sonido agradable click
  const handleTabChange = (tab: 'game' | 'teacher') => {
    playSound('click');
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-[#0a192f] text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950">
      
      {/* 1. Header / Barra de Navegación Profesional */}
      <header className="bg-slate-900/40 backdrop-blur-md border-b-2 border-amber-500/30 sticky top-0 z-40 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Título de la app */}
          <div className="flex items-center gap-3.5 select-none">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-900 to-indigo-850 flex items-center justify-center border border-amber-500/50 shadow-lg shadow-blue-500/10">
              <GraduationCap className="w-6.5 h-6.5 text-amber-400 stroke-[2.5]" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-end gap-2 leading-none">
                <h1 className="text-2xl md:text-3xl font-black text-amber-400 tracking-tighter italic uppercase leading-none">Genette Master</h1>
                <span className="text-[9px] font-mono text-amber-400 bg-amber-400/10 border border-amber-400/20 px-1 py-0.2 rounded font-black uppercase">LABORATORIO</span>
              </div>
              <p className="text-[10px] md:text-xs text-slate-400 font-bold tracking-widest uppercase font-mono leading-none">
                Narratología de Gérard Genette • Laboratorio Avanzado
              </p>
            </div>
          </div>

          {/* Selector de Vistas / Toolbar con Nivel del Jugador */}
          <div className="flex flex-wrap items-center gap-4 glass-card p-2.5 rounded-xl">
            {/* Meta-indicador de nivel */}
            <div className="text-right px-1 hidden sm:block">
              <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-widest leading-none">RANGO NARRATIVO</span>
              <span className="text-amber-500 font-black text-xs md:text-sm uppercase tracking-tight">{stats.rank}</span>
            </div>
            
            <div className="hidden sm:block h-6 w-[1px] bg-slate-800"></div>

            {/* Botón de Sonido de Prueba */}
            <button
              onClick={() => playSound('unlock')}
              title="Probar sonidos sintetizados"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700/60 transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>

            {/* Botón de Reinicio Instantáneo de Partida */}
            <button
              onClick={() => {
                playSound('click');
                setShowResetModal(true);
              }}
              title="Reiniciar toda la partida en cualquier momento"
              className="flex items-center gap-1.5 p-2 px-3 rounded-lg bg-red-950/40 hover:bg-red-900/50 text-rose-400 hover:text-rose-300 border border-red-900/40 hover:border-red-500/50 transition-all cursor-pointer text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            {/* Alternar Modos */}
            <div className="bg-slate-950/80 border border-slate-800/80 p-1 rounded-lg flex">
              <button
                id="student-view-tab"
                onClick={() => handleTabChange('game')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer
                  ${activeTab === 'game' 
                    ? 'bg-blue-800/80 text-white border border-blue-500/30 font-black shadow-lg shadow-blue-500/10' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'}`}
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-400" /> Estudiante
              </button>
              
              <button
                id="teacher-view-tab"
                onClick={() => handleTabChange('teacher')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-black transition-all cursor-pointer
                  ${activeTab === 'teacher' 
                    ? 'bg-amber-500 text-slate-950 font-black' 
                    : 'text-slate-450 hover:text-white hover:bg-slate-900/40'}`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" /> Docente
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* 2. Cuerpo Central / Contenido */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 md:py-8">
        {activeTab === 'game' ? (
          
          /* CONTENIDO PARA ESTUDIANTES JUEGO JEOPARDY */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Sección Izquierda: Progreso y Tablero Principal (3/4 de ancho) */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Progreso del rango actual */}
              <ProgressBar 
                score={stats.score} 
                rank={stats.rank} 
                adaptiveLevel={stats.adaptiveDifficultyLevel} 
              />
              
              {/* Tablero de Preguntas */}
              <GameBoard 
                stats={stats} 
                getAdaptiveQuestion={getAdaptiveQuestion} 
                onSelectQuestion={(q) => {
                  playSound('click');
                  setSelectedQuestion(q);
                }} 
              />
            </div>

            {/* Sección Derecha: Marcadores y Logros (1/4 de ancho) */}
            <div className="space-y-6 lg:sticky lg:top-20">
              {/* Marcador */}
              <ScoreBoard stats={stats} />
              
              {/* Lista desbloqueable de logros */}
              <AchievementSystem achievements={achievements} />
            </div>

          </div>

        ) : (
          
          /* PANEL DOCENTE (TeacherDashboard) */
          <TeacherDashboard 
            stats={stats} 
            history={history} 
            onReset={() => {
              playSound('click');
              setShowResetModal(true);
            }} 
          />

        )}
      </main>

      {/* 3. Footer de Licencia Académica y Atribución */}
      <footer className="bg-[#071324] border-t border-slate-900/45 py-6 px-4 md:px-8 text-center text-slate-500 text-[11px] font-mono select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <p>© 2026 Genette Master. Proyecto Gamificado de Análisis Semiótico de Narratología Gérard Genette.</p>
          <div className="flex gap-4 items-center">
            <span className="text-slate-600">v2.1 (Clínico)</span>
            <span>•</span>
            <button
              onClick={() => {
                playSound('click');
                setShowResetModal(true);
              }}
              className="text-slate-500 hover:text-red-400 hover:underline flex items-center gap-1 transition-all cursor-pointer font-mono"
            >
              <RefreshCw className="w-3 h-3" /> Reiniciar Simulación
            </button>
          </div>
        </div>
      </footer>

      {/* 4. Modal de Preguntas Activo */}
      {selectedQuestion && (
        <QuestionCard 
          question={selectedQuestion} 
          onSubmitAnswer={(q, option) => submitAnswer(q, option)} 
          onClose={() => setSelectedQuestion(null)} 
        />
      )}

      {/* 5. Modal de Confirmación de Reinicio */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0a192f]/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-gradient-to-b from-[#0e1f3d]/95 to-slate-900/98 backdrop-blur-[16px] border border-white/10 p-6 rounded-3xl shadow-2xl relative shadow-black/85">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto text-rose-450 animate-pulse">
                <RefreshCw className="w-5.5 h-5.5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-black text-white uppercase tracking-tight">¿Confirmar reinicio?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Estás a punto de reestablecer todo tu progreso. Se perderá tu rango actual, tu puntuación acumulada de <span className="text-amber-400 font-extrabold">{stats.score.toLocaleString()} pts</span>, tu racha y tus logros desbloqueados. Esta acción no se puede deshacer.
                </p>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={() => {
                    playSound('click');
                    setShowResetModal(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-xs font-bold text-slate-300 transition-colors border border-slate-700/50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    resetGame();
                    setShowResetModal(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-xs font-black text-white transition-all shadow-lg shadow-red-950/40 cursor-pointer border border-red-500/20"
                >
                  Reiniciar todo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
