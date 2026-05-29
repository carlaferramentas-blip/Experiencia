/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LESSONS, DOMAINS } from './data/lessons';
import { QUIZZES } from './data/quizzes';
import Simulations from './components/Simulations';
import Quizzes from './components/Quizzes';
import { 
  GraduationCap, 
  BookOpen, 
  Cpu, 
  CheckCircle, 
  Award, 
  BookMarked, 
  Copy, 
  Search, 
  Sparkles, 
  BookmarkCheck,
  Smartphone,
  Shield,
  Clock,
  HelpCircle
} from 'lucide-react';

export default function App() {
  // Navigation State: 'home', 'study', 'sims', 'quizzes', 'resources'
  const [currentPage, setCurrentPage] = useState<'home' | 'study' | 'sims' | 'quizzes' | 'resources'>('home');
  
  // Progress states saved in localStorage or reset
  const [readLessons, setReadLessons] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<{ [quizId: string]: number }>({});
  
  // Lesson Detail Selection State
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id);
  const [lessonCheckAnswers, setLessonCheckAnswers] = useState<{ [checkId: string]: number }>({});
  const [lessonCheckVerdict, setLessonCheckVerdict] = useState<{ [checkId: string]: boolean | null }>({});

  // Glossary search & Citation Builder states
  const [glossarySearch, setGlossarySearch] = useState('');
  const [citationForm, setCitationForm] = useState({
    author: '',
    year: '2026',
    title: '',
    site: '',
    url: ''
  });
  const [showCitationCopied, setShowCitationCopied] = useState(false);

  // Daily random study tip
  const [dailyTip, setDailyTip] = useState('');

  const STUDY_TIPS = [
    "Evita usar a mesma palavra-passe em sites diferentes! Um gestor de chaves ajuda a manter contas seguras.",
    "No Google, podes usar aspas \"termo\" para pesquisar uma expressão exata sem resultados dispersos.",
    "As licenças Creative Commons permitem partilhar conteúdos de forma legal indicando os devidos créditos (BY).",
    "As aplicações móveis reagem a eventos (clique no ecrã, rotação do telefone ou alteração de GPS).",
    "A georreferenciação em fotos móveis insere dados ocultos chamados metadados EXIF. Tem cuidado ao partilhá-las!",
    "Escrever tudo em letras maiúsculas em chats ou emails equivale a gritar. Respeita a Netiqueta!"
  ];

  useEffect(() => {
    // Generate a secure, randomized study tip
    const randomTip = STUDY_TIPS[Math.floor(Math.random() * STUDY_TIPS.length)];
    setDailyTip(randomTip);

    // Load progress from localStorage
    try {
      const savedRead = localStorage.getItem('tic_9_read_lessons');
      const savedScores = localStorage.getItem('tic_9_quiz_scores');
      if (savedRead) setReadLessons(JSON.parse(savedRead));
      if (savedScores) setQuizScores(JSON.parse(savedScores));
    } catch (e) {
      console.error("Error reading storage keys", e);
    }
  }, []);

  const handleMarkAsRead = (lessonId: string) => {
    let updated: string[];
    if (readLessons.includes(lessonId)) {
      updated = readLessons.filter(id => id !== lessonId);
    } else {
      updated = [...readLessons, lessonId];
    }
    setReadLessons(updated);
    localStorage.setItem('tic_9_read_lessons', JSON.stringify(updated));
  };

  const handleQuizScore = (quizId: string, percentage: number) => {
    const updated = { ...quizScores, [quizId]: Math.max(quizScores[quizId] ?? 0, percentage) };
    setQuizScores(updated);
    localStorage.setItem('tic_9_quiz_scores', JSON.stringify(updated));
  };

  const handleCheckValidation = (checkId: string, selectedIdx: number, correctIdx: number) => {
    setLessonCheckAnswers({ ...lessonCheckAnswers, [checkId]: selectedIdx });
    setLessonCheckVerdict({ ...lessonCheckVerdict, [checkId]: selectedIdx === correctIdx });
  };

  // Glossary Dictionary of TIC Terms
  const GLOSSARY_TERMS = [
    { term: "Acelerómetro", definition: "Sensor físico do smartphone que mede a aceleração, detetando inclinações e abanões." },
    { term: "Atuador", definition: "Componente físico que converte energia elétrica em ações mecânicas ou visuais (motor, LED or altifalante)." },
    { term: "Comunicação Síncrona", definition: "Interação digital que decorre em tempo real (ex: videochamada, chat ao vivo)." },
    { term: "Comunicação Assíncrona", definition: "Interação que ocorre com desfasamento de tempo (ex: correio eletrónico, comentários)." },
    { term: "Copyright", definition: "Direitos exclusivos reservados ao autor de uma obra intelectual. Implica proibição de livre cópia." },
    { term: "Creative Commons", definition: "Conjunto de licenças públicas flexíveis que autorizam o uso de trabalhos de forma gratuita sob condições definidas." },
    { term: "EXIF (Metadados)", definition: "Metadados invisíveis ocultos num ficheiro fotográfico que guardam dados técnicos (modelo, GPS, hora, flash)." },
    { term: "Fake News", definition: "Desinformação deliberada com intuito de mentir, gerar lucros publicitários ou manipular convicções sociais." },
    { term: "Georreferenciação", definition: "Atribuição de coordenadas geográficas (GPS) a bens digitais, fotos ou locais físicos." },
    { term: "Netiqueta", definition: "Regras informais de conduta e educação aplicáveis à convivência cívica e pacífica na Internet." },
    { term: "Plágio", definition: "Apresentar ideias, códigos ou textos alheios como próprios sem referenciar devidamente o autor original." },
    { term: "Sensor", definition: "Hardware de um dispositivo digital que recolhe valores físicos do ambiente (luz, calor, som, proximidade)." },
    { term: "Variável", definition: "Elemento de armazenamento em programação para guardar valores temporários mutáveis durante a corrida do código." }
  ];

  const filteredGlossary = GLOSSARY_TERMS.filter(
    item => item.term.toLowerCase().includes(glossarySearch.toLowerCase()) || 
            item.definition.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  // APA Reference citation builder logic
  const generatedCitation = citationForm.author || citationForm.title
    ? `${citationForm.author || "[Autor]"}. (${citationForm.year || "s.d."}). *${citationForm.title || "[Título do Artigo]"}.* obtido de ${citationForm.site || "[Nome do Site de Citação]"}: ${citationForm.url || "[Diretório URL]"}`
    : "";

  const handleCopyCitation = () => {
    if (!generatedCitation) return;
    navigator.clipboard.writeText(generatedCitation);
    setShowCitationCopied(true);
    setTimeout(() => setShowCitationCopied(false), 2000);
  };

  // Calculations for profile overall stats
  const lessonsCompletionRate = LESSONS.length > 0 
    ? Math.round((readLessons.length / LESSONS.length) * 100) 
    : 0;

  const averageQuizScore = Object.keys(quizScores).length > 0
    ? Math.round((Object.values(quizScores) as number[]).reduce((a, b) => a + b, 0) / Object.keys(quizScores).length)
    : 0;

  return (
    <div id="full-page-wrapper" className="min-h-screen bg-[#f8fafc] text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* HEADER BAR AND BRANDING */}
      <header id="main-navigation-header" className="h-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-4 sm:px-8 flex items-center justify-between shadow-lg shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-inner">
            <span className="text-indigo-600 font-black text-xl italic leading-none">T</span>
          </div>
          <div>
            <h1 className="text-md font-extrabold tracking-tight text-white leading-none">TIC 9.º ANO</h1>
            <span className="text-[10px] text-white/80 font-medium tracking-wider uppercase hidden sm:inline">Suporte de Estudo e Recursos</span>
          </div>
        </div>

        {/* Desktop Switching Navigation Links */}
        <nav id="desktop-nav-links" className="hidden md:flex items-center gap-2 font-semibold">
          <button
            id="nav-home"
            onClick={() => setCurrentPage('home')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentPage === 'home' 
                ? 'bg-white/20 text-white shadow-sm' 
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Painel
          </button>
          <button
            id="nav-study"
            onClick={() => setCurrentPage('study')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentPage === 'study' 
                ? 'bg-white/20 text-white shadow-sm' 
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Matérias
          </button>
          <button
            id="nav-sims"
            onClick={() => setCurrentPage('sims')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentPage === 'sims' 
                ? 'bg-white/20 text-white shadow-sm' 
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Simulações
          </button>
          <button
            id="nav-quizzes"
            onClick={() => setCurrentPage('quizzes')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentPage === 'quizzes' 
                ? 'bg-white/20 text-white shadow-sm' 
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Questionários
          </button>
          <button
            id="nav-resources"
            onClick={() => setCurrentPage('resources')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              currentPage === 'resources' 
                ? 'bg-white/20 text-white shadow-sm' 
                : 'text-white/90 hover:bg-white/10'
            }`}
          >
            Glossário & Citações
          </button>
        </nav>


      </header>

      {/* MOBILE BOTTOM NAV BAR */}
      <div id="mobile-nav-bar" className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 border-t border-slate-155 dark:border-slate-800/60 h-16 flex items-center justify-around px-2 z-50 backdrop-blur-md">
        <button
          onClick={() => setCurrentPage('home')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors ${
            currentPage === 'home' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
          }`}
        >
          <GraduationCap className="w-5 h-5" />
          <span>Painel</span>
        </button>
        <button
          onClick={() => setCurrentPage('study')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors ${
            currentPage === 'study' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Matérias</span>
        </button>
        <button
          onClick={() => setCurrentPage('sims')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors ${
            currentPage === 'sims' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
          }`}
        >
          <Cpu className="w-5 h-5" />
          <span>Simuladores</span>
        </button>
        <button
          onClick={() => setCurrentPage('quizzes')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors ${
            currentPage === 'quizzes' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>Testes</span>
        </button>
        <button
          onClick={() => setCurrentPage('resources')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors ${
            currentPage === 'resources' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
          }`}
        >
          <BookMarked className="w-5 h-5" />
          <span>Dicionário</span>
        </button>
      </div>

      {/* CORE FRAME LAYOUT */}
      <main id="main-content-flow" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
        
        {/* Vibrant Amber Tip Day card */}
        <div id="tip-marquee-banner" className="bg-amber-400 text-amber-950 rounded-3xl p-5 md:p-6 shadow-md border-b-2 border-amber-500 flex gap-4 items-start sm:items-center mb-8">
          <div className="p-1 px-2 rounded-xl bg-amber-500/20 text-amber-950 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl select-none" role="img" aria-label="lightbulb">💡</span>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-black text-amber-900 uppercase tracking-widest font-mono">Dica do Dia</span>
            <p className="text-xs sm:text-sm font-semibold leading-relaxed">{dailyTip}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME PAGE / DASHBOARD */}
          {currentPage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Profile Card and Stats */}
              <div id="profile-stats-panel" className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 border-[14px] border-indigo-600/10 dark:border-indigo-400/10 rounded-full pointer-events-none" />
                
                {/* Greeting & Quick Summary Column */}
                <div className="md:col-span-6 space-y-4 pr-4">
                  <div className="space-y-1.5 animate-fade-in">
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest font-mono font-sans">Boas-vindas, Estudante</span>
                    <h2 className="text-xl sm:text-2xl font-bold font-sans text-slate-900 dark:text-white leading-tight">
                      Pronto para subir as tuas notas de TIC? 🚀
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-455 leading-relaxed">
                    Esta ferramenta interativa apoia a preparação para a disciplina de Tecnologias de Informação e Comunicação do 9.º ano de escolaridade em Portugal, cobrindo Segurança Móvel, Direitos de Autor, Fake News e Algoritmia.
                  </p>
                  
                  {/* Shortcut navigation quick selectors */}
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={() => setCurrentPage('study')}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-3 rounded-xl transition"
                    >
                      Ir para Estudo Teórico
                    </button>
                    <button
                      onClick={() => setCurrentPage('sims')}
                      className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/60 text-slate-800 dark:text-slate-200 font-bold text-xs px-4 py-3 rounded-xl transition"
                    >
                      Experimentar Simulações
                    </button>
                  </div>
                </div>

                {/* Performance Stats Column */}
                <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t md:border-t-0 md:border-b-0 border-slate-100 dark:border-slate-800 pt-6 md:pt-0">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">Matérias Lidas</span>
                      <BookmarkCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="mt-4">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        {readLessons.length} <span className="text-xs text-slate-400 font-normal">de {LESSONS.length}</span>
                      </p>
                      <div className="w-full bg-slate-200 dark:bg-slate-850 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-indigo-600 h-full" style={{ width: `${lessonsCompletionRate}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono mt-2 block">{lessonsCompletionRate}% de progresso</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">Média Testes</span>
                      <Award className="w-5 h-5 text-indigo-605 dark:text-indigo-400" />
                    </div>
                    <div className="mt-4">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">
                        {Object.keys(quizScores).length === 0 ? '--' : `${averageQuizScore}%`}
                      </p>
                      <div className="w-full bg-slate-200 dark:bg-slate-855 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: `${averageQuizScore || 0}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-405 font-mono mt-2 block">
                        {Object.keys(quizScores).length} de {QUIZZES.length} questionários respondidos
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Syllabus Domains Grid */}
              <div id="domains-grid-container" className="space-y-4">
                <div className="space-y-1 text-left">
                  <h3 className="text-lg font-bold font-sans text-slate-950 dark:text-white">Domínios de Trabalho Essenciais (TIC)</h3>
                  <p className="text-xs text-slate-500">A disciplina de TIC está assente em quatro pilares estruturantes pelo Ministério da Educação de Portugal.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
                  {DOMAINS.map(dom => {
                    const domainLessons = LESSONS.filter(l => l.domainId === dom.id);
                    const completedInDomain = domainLessons.filter(l => readLessons.includes(l.id)).length;
                    
                    return (
                      <div
                        key={dom.id}
                        id={`domain-overview-${dom.id}`}
                        className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl hover:border-indigo-200 dark:hover:border-indigo-800 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                        onClick={() => {
                          const firstLesson = LESSONS.find(l => l.domainId === dom.id);
                          if (firstLesson) {
                            setSelectedLessonId(firstLesson.id);
                          }
                          setCurrentPage('study');
                        }}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-3xl">{dom.emoji}</span>
                            <span className="font-mono text-[10px] font-bold text-slate-400">Domínio #{dom.id}</span>
                          </div>
                          
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{dom.title}</h4>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-3">{dom.description}</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-50 dark:border-slate-800/50 mt-4 flex justify-between items-center text-[10px]">
                          <span className="text-slate-500">Progresso Estudo</span>
                          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                            {completedInDomain} de {domainLessons.length} lidas
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: STUDY NOTES / THEORY COMPREHENSION CHECKS */}
          {currentPage === 'study' && (
            <motion.div
              key="page-study"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Side: Lessons Index panel */}
              <div id="lessons-sidebar-col" className="lg:col-span-4 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold font-sans text-slate-950 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-500" /> Sumários das Matérias
                  </h3>
                  <p className="text-xs text-slate-500">Seleciona o sumário que desejas ler na barra lateral abaixo.</p>
                </div>

                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                  {LESSONS.map(lesson => {
                    const isSelected = selectedLessonId === lesson.id;
                    const isRead = readLessons.includes(lesson.id);
                    
                    return (
                      <button
                        key={lesson.id}
                        id={`btn-lesson-sidebar-${lesson.id}`}
                        onClick={() => {
                          setSelectedLessonId(lesson.id);
                          // Reset state checks when switching lessons
                          setLessonCheckAnswers({});
                          setLessonCheckVerdict({});
                        }}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                        isSelected 
                          ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 shadow-sm' 
                          : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-805 hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-slate-200 text-slate-700 dark:text-slate-350'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg bg-slate-100 dark:bg-slate-800 p-2 rounded-xl">{lesson.emoji}</span>
                        <div className="text-left">
                          <h4 className={`text-xs font-bold leading-snug ${isSelected ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-900 dark:text-white'}`}>{lesson.title}</h4>
                          <p className={`text-[10px] leading-none mt-1 ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>Domínio #{lesson.domainId}</p>
                        </div>
                      </div>

                      {/* Read mark indicator icon */}
                      {isRead && (
                        <CheckCircle className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-emerald-500'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side: active Lesson detailed text panel */}
            {(() => {
              const activeLesson = LESSONS.find(l => l.id === selectedLessonId);
              if (!activeLesson) return <div className="lg:col-span-8">Erro de carregamento.</div>;
              const isRead = readLessons.includes(activeLesson.id);

              return (
                <div id="lesson-detail-col" className="lg:col-span-8 space-y-6">
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.06] dark:opacity-[0.12] pointer-events-none">
                      <div className="w-32 h-32 border-[12px] border-indigo-600 rounded-full" />
                    </div>
                    
                    {/* Active Lesson Header info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{activeLesson.emoji}</span>
                          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider font-mono">Domínio {activeLesson.domainId}</span>
                        </div>
                        <h3 className="text-xl font-bold font-sans text-slate-900 dark:text-white leading-snug">{activeLesson.title}</h3>
                      </div>
                      <button
                        id="btn-mark-lesson"
                        onClick={() => handleMarkAsRead(activeLesson.id)}
                        className={`text-xs font-bold px-5 py-3 rounded-2xl transition-all duration-300 flex items-center gap-1.5 active:scale-95 shadow-md ${
                          isRead 
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-2 border-emerald-500/20' 
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5'
                        }`}
                      >
                          {isRead ? (
                            <>
                              <CheckCircle className="w-4 h-4" /> Matéria Concluída
                            </>
                          ) : (
                            'Marcar como Lida'
                          )}
                        </button>
                      </div>

                      {/* Lesson Content Sections */}
                      <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                        {activeLesson.content.map((sec, sIdx) => (
                          <div key={sIdx} className="space-y-3">
                            <h4 className="text-md font-bold text-slate-900 dark:text-white font-sans">{sec.sectionTitle}</h4>
                            {sec.paragraphs.map((p, pIdx) => (
                              <p key={pIdx} className="leading-relaxed text-xs sm:text-sm">{p}</p>
                            ))}

                            {/* Additional supportive lists */}
                            {sec.bullets && (
                              <ul className="list-disc pl-5 space-y-1.5 pt-1">
                                {sec.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="text-xs sm:text-sm text-slate-650 dark:text-slate-400">{b}</li>
                                ))}
                              </ul>
                            )}

                            {/* Supplementary checklist boxes */}
                            {sec.tips && (
                              <div className="bg-indigo-50/40 dark:bg-slate-950 p-4 rounded-xl border border-indigo-100/10 space-y-1.5 mt-3">
                                <span className="text-[10px] uppercase font-bold text-indigo-500 tracking-wider">💡 Conselhos de Sucesso e Estudo:</span>
                                <ul className="space-y-1 text-xs">
                                  {sec.tips.map((tip, tIdx) => (
                                    <li key={tIdx} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                                      <span className="text-indigo-500 select-none">•</span>
                                      <span>{tip}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Interactive Micro Checks / Concept Checks */}
                            {sec.conceptChecks && sec.conceptChecks.map((chk, cIdx) => {
                              const checkId = `${activeLesson.id}_s${sIdx}_c${cIdx}`;
                              const selectedAns = lessonCheckAnswers[checkId];
                              const verdict = lessonCheckVerdict[checkId];

                              return (
                                <div key={cIdx} className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3.5 mt-4">
                                  <div className="flex items-center gap-2">
                                    <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Compreensão Rápida</span>
                                    <span className="text-[10px] font-mono font-bold text-slate-450">&lsaquo; Sem Avaliação Formal &rsaquo;</span>
                                  </div>
                                  <p className="text-xs font-bold text-slate-900 dark:text-white">{chk.question}</p>
                                  
                                  <div className="space-y-2">
                                    {chk.options.map((opt, oIdx) => {
                                      const isSelect = selectedAns === oIdx;
                                      return (
                                        <button
                                          key={oIdx}
                                          disabled={selectedAns !== undefined}
                                          onClick={() => handleCheckValidation(checkId, oIdx, chk.correctAnswer)}
                                          className={`w-full text-left p-3 rounded-lg text-xs leading-normal border transition ${
                                            selectedAns === undefined 
                                              ? 'border-slate-200 dark:border-slate-800 hover:bg-slate-100/40 dark:hover:bg-slate-900 cursor-pointer' 
                                              : isSelect 
                                              ? (verdict ? 'border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-400' : 'border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-450')
                                              : 'opacity-50 border-slate-100 dark:border-slate-900'
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {/* Explanation display for verification */}
                                  {verdict !== undefined && (
                                    <div className={`p-3 rounded-xl text-xs flex gap-2 ${
                                      verdict 
                                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-355' 
                                        : 'bg-rose-50/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-355'
                                    }`}>
                                      <p>
                                        <strong>{verdict ? 'Correto! ' : 'Incorreto. '}</strong>
                                        {chk.explanation}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>

                      {/* Fast Switch footer to next lesson */}
                      <div className="border-t border-slate-100 dark:border-slate-800 pt-5 mt-6 flex justify-between items-center text-xs">
                        <span className="text-slate-400">Excelente trabalho a de expandir competências!</span>
                        <div className="flex gap-2">
                          {LESSONS.indexOf(activeLesson) > 0 && (
                            <button
                              onClick={() => {
                                const prev = LESSONS[LESSONS.indexOf(activeLesson) - 1];
                                setSelectedLessonId(prev.id);
                              }}
                              className="text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white px-3 py-1.5 rounded transition"
                            >
                              Anterior
                            </button>
                          )}
                          {LESSONS.indexOf(activeLesson) < LESSONS.length - 1 && (
                            <button
                              onClick={() => {
                                const next = LESSONS[LESSONS.indexOf(activeLesson) + 1];
                                setSelectedLessonId(next.id);
                              }}
                              className="bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 font-bold px-3.5 py-2 rounded-xl transition text-indigo-600 dark:text-white"
                            >
                              Próxima lição
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

          {/* TAB 3: SIMULATIONS HUB */}
          {currentPage === 'sims' && (
            <motion.div
              key="page-sims"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 animate-fade-in"
            >
              <div id="sims-header" className="space-y-1 text-left">
                <h3 className="text-xl font-bold font-sans text-slate-950 dark:text-white">Simulações Curriculares Práticas</h3>
                <p className="text-xs text-slate-500 max-w-xl">
                  Experimenta o papel de programador de aplicaçõesmóveis, auditor de segurança móvel ou investigador de notícias. Estas simulações ensinam de forma imersiva e interativa.
                </p>
              </div>
              
              {/* Load Simulations Sub-component */}
              <Simulations />
            </motion.div>
          )}

          {/* TAB 4: QUIZZES HUB */}
          {currentPage === 'quizzes' && (
            <motion.div
              key="page-quizzes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Load Quizzes Sub-component */}
              <Quizzes 
                onQuizScore={handleQuizScore}
                savedScores={quizScores}
              />
            </motion.div>
          )}

          {/* TAB 5: DICTIONARY AND APA CITATIONS BUILDER */}
          {currentPage === 'resources' && (
            <motion.div
              key="page-resources"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div id="resources-intro-div" className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Ferramentas de Escrita e Investigação</h3>
                <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
                  Para os teus trabalhos de pesquisa, precisas de usar terminologias adequadas e referenciar os autores de forma ética para evitar o plágio. Estas ferramentas apoiam o teu percurso.
                </p>
              </div>

              <div id="resources-grid-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left block Column: APA Citation Builder */}
                <div id="citations-builder-col" className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-150 dark:border-slate-800/80 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <BookMarked className="w-5 h-5 text-indigo-500" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Gerador de Referências Bibliográficas (APA)</h4>
                      <p className="text-[10px] text-slate-400">Cria a tua bibliografia de forma ética e precisa.</p>
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-3.5 text-xs">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2 space-y-1">
                        <label htmlFor="citation-author" className="font-semibold text-slate-600">Autor (Sobrenome, Iniciais)</label>
                        <input
                          id="citation-author"
                          type="text"
                          placeholder="ex: Silva, J. A."
                          value={citationForm.author}
                          onChange={(e) => setCitationForm({ ...citationForm, author: e.target.value })}
                          className="w-full bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="citation-year" className="font-semibold text-slate-600 text-left">Ano</label>
                        <input
                          id="citation-year"
                          type="text"
                          placeholder="ex: 2026"
                          value={citationForm.year}
                          onChange={(e) => setCitationForm({ ...citationForm, year: e.target.value })}
                          className="w-full bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="citation-title" className="font-semibold text-slate-600">Título do Artigo / Página</label>
                      <input
                        id="citation-title"
                        type="text"
                        placeholder="ex: Impacto das Tecnologias Emergentes na Educação"
                        value={citationForm.title}
                        onChange={(e) => setCitationForm({ ...citationForm, title: e.target.value })}
                        className="w-full bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="citation-site" className="font-semibold text-slate-600">Nome do Site</label>
                        <input
                          id="citation-site"
                          type="text"
                          placeholder="ex: DGE Educação"
                          value={citationForm.site}
                          onChange={(e) => setCitationForm({ ...citationForm, site: e.target.value })}
                          className="w-full bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="citation-url" className="font-semibold text-slate-600">Diretório URL</label>
                        <input
                          id="citation-url"
                          type="text"
                          placeholder="ex: https://dge.mec.pt/tic-9"
                          value={citationForm.url}
                          onChange={(e) => setCitationForm({ ...citationForm, url: e.target.value })}
                          className="w-full bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Render copy block */}
                  {generatedCitation && (
                    <div id="copied-citation-preview" className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-820 space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 font-bold">
                        <span>PRÉ-VISUALIZAÇÃO APA:</span>
                        <button
                          id="btn-copy-citation"
                          onClick={handleCopyCitation}
                          className="text-indigo-600 dark:text-indigo-400 hover:opacity-80 transition flex items-center gap-1"
                        >
                          <Copy className="w-3.5 h-3.5" /> Copiar Citação
                        </button>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-350 italic break-words bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-900 p-3 rounded-xl">
                        {generatedCitation}
                      </p>
                      
                      <AnimatePresence>
                        {showCitationCopied && (
                          <motion.span
                            id="copied-indicator"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-[10px] text-emerald-500 font-bold block"
                          >
                            ✓ Copiado para a área de transferência! Prontinho para colar na bibliografia do teu trabalho.
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Right block Column: Interactive Dictionary Search */}
                <div id="glossary-dictionary-col" className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-150 dark:border-slate-800/80 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <Search className="w-5 h-5 text-indigo-505" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Glossário de Termos de Exame de TIC</h4>
                      <p className="text-[10px] text-slate-402">Pesquisa conceitos-chave exigidos na matriz curricular.</p>
                    </div>
                  </div>

                  {/* Search box input widget */}
                  <div className="relative">
                    <input
                      id="input-glossary-search"
                      type="text"
                      placeholder="Pesquisa por termo ou palavra exata (ex: sensor, ética)..."
                      value={glossarySearch}
                      onChange={(e) => setGlossarySearch(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-955 p-3 pl-10 rounded-xl text-xs border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  </div>

                  {/* Search outcome dict */}
                  <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
                    {filteredGlossary.length === 0 ? (
                      <p className="text-xs text-slate-400 italic text-center py-8">Nenhum termo encontrado. Tenta pesquisar outra palavra-chave.</p>
                    ) : (
                      filteredGlossary.map((item, idx) => (
                        <div
                          key={idx}
                          id={`glossary-item-${idx}`}
                          className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900/60 rounded-xl text-xs tracking-wide"
                        >
                          <strong className="text-slate-900 dark:text-white font-sans text-xs flex items-center gap-1.5 mb-1">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> {item.term}
                          </strong>
                          <p className="text-slate-500 dark:text-slate-400 leading-normal pl-3">{item.definition}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* FOOTER GENERAL LICENSE META */}
      <footer id="global-layout-footer" className="bg-white dark:bg-slate-900 border-t border-slate-150 dark:border-slate-850/60 py-6 text-center text-xs text-slate-400 mt-auto pb-24 md:pb-6">
        <div className="max-w-7xl mx-auto px-4 space-y-1 text-[11px]">
          <p>© 2026 Direções Curriculares TIC — Desenvolvido em sintonia com as Aprendizagens Essenciais 9.º Ano.</p>
          <p className="flex justify-center items-center gap-1.5">
            <span>🛡️ Ética, Investigação, Colaboração, Inovação.</span>
            <span>•</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Licenciado sob Creative Commons CC BY-NC-SA 4.0</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
