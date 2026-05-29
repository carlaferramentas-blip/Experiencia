/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZZES } from '../data/quizzes';
import { DOMAINS } from '../data/lessons';
import { 
  CheckCircle, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  HelpCircle, 
  Award, 
  BookOpen,
  ArrowLeft,
  ThumbsUp,
  Meh
} from 'lucide-react';

interface QuizzesProps {
  onQuizScore: (quizId: string, scorePercentage: number) => void;
  savedScores: { [quizId: string]: number };
}

export default function Quizzes({ onQuizScore, savedScores }: QuizzesProps) {
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const activeQuiz = QUIZZES.find(q => q.id === selectedQuizId);

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setQuizFinished(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIdx);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isAnswered || !activeQuiz) return;
    
    const correct = activeQuiz.questions[currentQuestionIdx].correctIndex;
    if (selectedOption === correct) {
      setCorrectCount(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    
    if (currentQuestionIdx < activeQuiz.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Calculate final score
      const finalPercentage = Math.round((correctCount / activeQuiz.questions.length) * 100);
      onQuizScore(activeQuiz.id, finalPercentage);
      setQuizFinished(true);
    }
  };

  const handleExitQuiz = () => {
    setSelectedQuizId(null);
  };

  return (
    <div id="quiz-hub-container" className="space-y-6">
      <AnimatePresence mode="wait">
        {/* LIST SCREEN (No quiz selected) */}
        {!selectedQuizId && (
          <motion.div
            key="list-screen"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div id="quiz-intro-header" className="space-y-2">
              <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white">Questionários de Autoavaliação</h3>
              <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
                Testa a tua preparação em cada um dos domínios da disciplina. Podes responder aos testes quantas vezes desejares para obter a nota máxima!
              </p>
            </div>

            <div id="quiz-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUIZZES.map(quiz => {
                const domain = DOMAINS.find(d => d.id === quiz.domainId);
                const highScore = savedScores[quiz.id] ?? null;

                return (
                  <div
                    key={quiz.id}
                    id={`quiz-card-${quiz.id}`}
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-3xl">{quiz.emoji}</span>
                        {highScore !== null && (
                          <span className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full ${
                            highScore >= 80 
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' 
                              : highScore >= 50 
                              ? 'bg-yellow-50 dark:bg-yellow-950/40 text-yellow-600 dark:text-yellow-400' 
                              : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                          }`}>
                            Melhor Nota: {highScore}%
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-md font-bold text-slate-900 dark:text-white leading-snug">{quiz.title}</h4>
                        <p className="text-xs text-slate-500 leading-normal line-clamp-2">{quiz.description}</p>
                      </div>

                      {domain && (
                        <div className="pt-2">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${domain.bgColor} ${domain.color}`}>
                            {domain.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 mt-4">
                      <button
                        id={`btn-start-${quiz.id}`}
                        onClick={() => handleStartQuiz(quiz.id)}
                        className="w-full bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/30 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        Começar Questionário <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ACTIVE QUIZ SCREEN */}
        {selectedQuizId && activeQuiz && (
          <motion.div
            key="quiz-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 max-w-3xl mx-auto"
          >
            {/* Header controls inside quiz */}
            <div id="quiz-header" className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <button
                id="btn-back-to-list"
                onClick={handleExitQuiz}
                className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white text-xs font-medium flex items-center gap-1.5 transition"
              >
                <ArrowLeft className="w-4 h-4" /> Abandonar Teste
              </button>
              <div className="text-right">
                <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono px-3 py-1 rounded-full">
                  Pergunta {currentQuestionIdx + 1} de {activeQuiz.questions.length}
                </span>
              </div>
            </div>

            {!quizFinished ? (
              <div id="active-question-card" className="space-y-6">
                {/* Progress bar indicator */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIdx) / activeQuiz.questions.length) * 100}%` }}
                  />
                </div>

                {/* Question Statement */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-indigo-500 uppercase flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" /> Pergunta Teórica
                  </span>
                  <h3 className="text-md sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {activeQuiz.questions[currentQuestionIdx].question}
                  </h3>
                </div>

                {/* Multiple choice options */}
                <div id="options-stack" className="space-y-3">
                  {activeQuiz.questions[currentQuestionIdx].options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === activeQuiz.questions[currentQuestionIdx].correctIndex;
                    
                    let cardStyle = "border-slate-200 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/40";
                    if (isSelected && !isAnswered) {
                      cardStyle = "border-indigo-500 bg-indigo-50/30 dark:bg-indigo-950/20";
                    }
                    if (isAnswered) {
                      if (isCorrect) {
                        cardStyle = "border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/25";
                      } else if (isSelected) {
                        cardStyle = "border-rose-500 bg-rose-50/40 dark:bg-rose-950/25";
                      } else {
                        cardStyle = "opacity-55 border-slate-100 dark:border-slate-900";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        id={`btn-option-${idx}`}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-xl border text-sm transition-all flex items-start gap-3 justify-between ${cardStyle} ${
                          !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                        }`}
                      >
                        <span className="flex gap-3">
                          <span className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold border ${
                            isSelected 
                              ? 'bg-indigo-600 border-indigo-600 text-white' 
                              : 'border-slate-300 dark:border-slate-700 text-slate-500'
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-slate-800 dark:text-slate-200 leading-normal">{option}</span>
                        </span>

                        {isAnswered && (
                          <span className="flex-shrink-0 ml-4 pt-0.5">
                            {isCorrect ? (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            ) : (
                              isSelected && <XCircle className="w-5 h-5 text-rose-500" />
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Answer Feedback / Critique segment */}
                {isAnswered && (
                  <motion.div
                    id="explanation-box"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl border flex gap-3 ${
                      selectedOption === activeQuiz.questions[currentQuestionIdx].correctIndex
                        ? 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-100 dark:border-emerald-900/20 text-emerald-900 dark:text-emerald-300'
                        : 'bg-rose-50 dark:bg-rose-950/25 border-rose-100 dark:border-rose-900/20 text-rose-900 dark:text-rose-300'
                    }`}
                  >
                    <BookOpen className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="font-bold">
                        {selectedOption === activeQuiz.questions[currentQuestionIdx].correctIndex 
                          ? 'Excelente! Resposta Correta.' 
                          : 'A resposta certa era outra! Vamos aprender:'}
                      </p>
                      <p>{activeQuiz.questions[currentQuestionIdx].explanation}</p>
                    </div>
                  </motion.div>
                )}

                {/* Controls Footer */}
                <div id="quiz-footer-actions" className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  {!isAnswered ? (
                    <button
                      id="btn-confirm-answer"
                      disabled={selectedOption === null}
                      onClick={handleConfirmAnswer}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold py-3.5 px-6 rounded-xl transition active:scale-95 shadow-md shadow-indigo-600/10"
                    >
                      Confirmar Resposta
                    </button>
                  ) : (
                    <button
                      id="btn-next-question"
                      onClick={handleNextQuestion}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3.5 px-6 rounded-xl transition flex items-center gap-1.5 active:scale-95 shadow-md shadow-indigo-600/10"
                    >
                      {currentQuestionIdx < activeQuiz.questions.length - 1 ? 'Seguinte Pergunta' : 'Finalizar Teste'} <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* END OF QUIZ SCORECARD PANEL */
              <motion.div
                key="quiz-finished-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 rounded-full mx-auto flex items-center justify-center">
                  <Award className="w-8 h-8 text-indigo-500" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Teste Concluído!</h3>
                  <p className="text-sm text-slate-500">Respondeste a todas as perguntas estruturadas de TIC do 9º ano.</p>
                </div>

                {/* High accuracy calculations */}
                <div id="score-block" className="max-w-[200px] mx-auto p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 space-y-1">
                  <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                    {correctCount} / {activeQuiz.questions.length}
                  </p>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Pontuação: {Math.round((correctCount / activeQuiz.questions.length) * 100)}%
                  </p>
                </div>

                {/* Motivational check-ins */}
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {correctCount === activeQuiz.questions.length ? (
                    <span className="flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <ThumbsUp className="w-4 h-4" /> Uau! Desempenho perfeito! Estás pronto para tirar um Excelente no exame de TIC!
                    </span>
                  ) : correctCount >= activeQuiz.questions.length / 2 ? (
                    <span className="flex items-center justify-center gap-1.5 text-yellow-600 dark:text-yellow-400 font-semibold">
                      <ThumbsUp className="w-4 h-4" /> Muito bom trabalho! Leste as notas e as críticas explicativas para corrigir as que falhaste?
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5 text-rose-500 font-semibold">
                      <Meh className="w-4 h-4" /> Estudar mais um pouco ajuda! Volta à aba de estudo e lê as notas teóricas para reforçar as metas.
                    </span>
                  )}
                </p>

                {/* Restart or Quit buttons */}
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    id="btn-retry-quiz"
                    onClick={() => handleStartQuiz(activeQuiz.id)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3.5 px-6 rounded-xl transition flex items-center justify-center gap-1.5 active:scale-95 shadow-md shadow-indigo-600/10"
                  >
                    <RotateCcw className="w-4 h-4" /> Repetir Questionário
                  </button>
                  <button
                    id="btn-back-exit"
                    onClick={handleExitQuiz}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold py-3.5 px-6 rounded-xl transition active:scale-95"
                  >
                    Voltar aos Questionários
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
