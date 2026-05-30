import { useState, useEffect } from 'react';
import { PlayerStats, HistoryEntry, Question, PlayerRank, Achievement } from '../types';
import { INITIAL_ACHIEVEMENTS, questionsDatabase } from '../data/questions';
import { playSound } from '../utils/audio';

function calculateRank(score: number): PlayerRank {
  if (score >= 2000) return "Maestro Genette";
  if (score >= 1200) return "Experto";
  if (score >= 500) return "Analista";
  return "Novato";
}

const STORAGE_KEY = "genette_master_game_state_v2";

export const useGameLogic = () => {
  // Estado básico
  const [stats, setStats] = useState<PlayerStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.stats) return parsed.stats;
      } catch (e) {
        console.error("Error loading saved game state", e);
      }
    }
    return {
      score: 0,
      streak: 0,
      rank: "Novato",
      correctCount: 0,
      wrongCount: 0,
      answeredIds: [],
      achievementsUnlocked: [],
      adaptiveDifficultyLevel: 2, // 1: Easy, 2: Medium, 3: Hard
      categoryStats: {}
    };
  });

  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.history) return parsed.history;
      } catch (e) {}
    }
    return [];
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.achievements) return parsed.achievements;
      } catch (e) {}
    }
    return INITIAL_ACHIEVEMENTS;
  });

  // Guardar en LocalStorage al cambiar de estado
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ stats, history, achievements }));
  }, [stats, history, achievements]);

  // Motor Adaptativo: Determina qué pregunta exacta servir en base al nivel y categoría seleccionada
  const getAdaptiveQuestion = (category: string, value: number): Question => {
    const entry = questionsDatabase[category]?.[value];
    if (!entry) {
      // Fallback a alguna por si acaso
      throw new Error(`No se encontró pregunta para la celda ${category} - ${value}`);
    }

    // Usar la dificultad adaptativa del jugador
    // nivel 1 -> easy
    // nivel 2 o 3 -> medium
    // nivel 4 o 5 -> hard
    const level = stats.adaptiveDifficultyLevel;
    if (level <= 1) {
      return entry.easy;
    } else if (level >= 3) {
      return entry.hard;
    } else {
      return entry.medium;
    }
  };

  // Evaluar logros desbloqueados
  const checkForAchievements = (newStats: PlayerStats, answeredQuestion: Question, isCorrect: boolean) => {
    let unlockedAny = false;
    const updatedAchievements = achievements.map(ach => {
      if (ach.unlocked) return ach;

      let meetsCondition = false;
      switch (ach.id) {
        case "first_correct":
          meetsCondition = newStats.correctCount >= 1;
          break;
        case "streak_3":
          meetsCondition = newStats.streak >= 3;
          break;
        case "streak_5":
          meetsCondition = newStats.streak >= 5;
          break;
        case "expert_rank":
          meetsCondition = newStats.score >= 600;
          break;
        case "genette_master":
          meetsCondition = newStats.score >= 2000;
          break;
        case "clean_sweep_cat":
          meetsCondition = isCorrect && answeredQuestion.value === 500;
          break;
        case "no_mistakes_3":
          meetsCondition = newStats.correctCount >= 5 && newStats.wrongCount === 0;
          break;
      }

      if (meetsCondition) {
        unlockedAny = true;
        return { ...ach, unlocked: true };
      }
      return ach;
    });

    if (unlockedAny) {
      playSound('unlock');
      setAchievements(updatedAchievements);
      
      const unlockedIds = updatedAchievements.filter(a => a.unlocked).map(a => a.id);
      setStats(prev => ({
        ...prev,
        achievementsUnlocked: unlockedIds
      }));
    }
  };

  // Responder pregunta
  const submitAnswer = (question: Question, selectedAnswer: string): boolean => {
    const isCorrect = question.correctAnswer === selectedAnswer;

    // Calcular puntaje
    // El acierto da el valor base de la card (p. ej. 300) + racha multiplicadora (streak * 15 ptos)
    // El fallo resta la mitad del valor base sin importar racha, y resetea la racha.
    const penalty = Math.floor(question.value * 0.5);
    const bonus = isCorrect ? (stats.streak * 15) : 0;
    const gainedPoints = isCorrect ? (question.value + bonus) : -penalty;

    const newScore = Math.max(0, stats.score + gainedPoints);
    const newStreak = isCorrect ? stats.streak + 1 : 0;
    const newRank = calculateRank(newScore);

    // Lógica del Motor Adaptativo:
    // Si responde bien: incrementamos su nivel de dificultad interna progresivamente (max 5)
    // Si falla: decrementamos su nivel para ofrecer remediación pedagógica en el siguiente turno (min 1)
    let newAdaptiveLevel = stats.adaptiveDifficultyLevel;
    let adaptiveAction = "Mantuvo nivel de dificultad";
    if (isCorrect) {
      if (newAdaptiveLevel < 5) {
        newAdaptiveLevel += 1;
        adaptiveAction = "Aumentó dificultad (+1 nivel)";
      }
    } else {
      if (newAdaptiveLevel > 1) {
        newAdaptiveLevel -= 1;
        adaptiveAction = "Disminuyó dificultad (Remediación pedagógica)";
      }
    }

    // Actualizar estadísticas por categoría
    const catName = question.category;
    const currentCatStats = stats.categoryStats[catName] || { correct: 0, total: 0 };
    const updatedCategoryStats = {
      ...stats.categoryStats,
      [catName]: {
        correct: currentCatStats.correct + (isCorrect ? 1 : 0),
        total: currentCatStats.total + 1
      }
    };

    const nextStats: PlayerStats = {
      ...stats,
      score: newScore,
      streak: newStreak,
      rank: newRank,
      correctCount: stats.correctCount + (isCorrect ? 1 : 0),
      wrongCount: stats.wrongCount + (isCorrect ? 0 : 1),
      answeredIds: [...stats.answeredIds, question.id],
      adaptiveDifficultyLevel: newAdaptiveLevel,
      categoryStats: updatedCategoryStats
    };

    // Agregar registro de historial
    const newHistoryEntry: HistoryEntry = {
      id: `${Date.now()}-${question.id}`,
      questionId: question.id,
      questionText: question.question,
      category: question.category,
      value: question.value,
      isCorrect,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      timestamp: new Date().toISOString(),
      adaptiveAction,
      conceptualCategory: question.conceptualCategory
    };

    playSound(isCorrect ? 'correct' : 'wrong');
    setStats(nextStats);
    setHistory(prev => [newHistoryEntry, ...prev]);

    // Chequear logros con el nuevo set de estadísticas
    checkForAchievements(nextStats, question, isCorrect);

    return isCorrect;
  };

  // Resetear juego entero
  const resetGame = () => {
    playSound('click');
    setStats({
      score: 0,
      streak: 0,
      rank: "Novato",
      correctCount: 0,
      wrongCount: 0,
      answeredIds: [],
      achievementsUnlocked: [],
      adaptiveDifficultyLevel: 2,
      categoryStats: {}
    });
    setHistory([]);
    setAchievements(INITIAL_ACHIEVEMENTS.map(a => ({ ...a, unlocked: false })));
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    stats,
    history,
    achievements,
    getAdaptiveQuestion,
    submitAnswer,
    resetGame,
  };
};
