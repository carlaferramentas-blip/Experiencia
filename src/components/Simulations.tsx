/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Smartphone, 
  Lock, 
  Sliders, 
  Compass, 
  Cpu, 
  Eye, 
  EyeOff, 
  Search, 
  Award,
  BookOpen,
  ArrowRight
} from 'lucide-react';

/* -------------------------------------------------------------
   SIMULATION 1: BLOCK PROGRAMMING FOR MOBILE APPS (IoT & Logic)
   ------------------------------------------------------------- */
interface GameBlock {
  id: string;
  type: 'event' | 'condition' | 'action';
  text: string;
  color: string;
  compatibleWith?: string;
}

const AVAILABLE_BLOCKS: GameBlock[] = [
  { id: 'b_evt_temp', type: 'event', text: 'Quando SENSOR_TEMPERATURA mudar', color: 'bg-indigo-600 dark:bg-indigo-500 text-white' },
  { id: 'b_evt_shake', type: 'event', text: 'Quando SENSOR_MOVIMENTO abanar', color: 'bg-indigo-600 dark:bg-indigo-500 text-white' },
  { id: 'b_cond_high', type: 'condition', text: 'Se Temperatura > 32 ºC então:', color: 'bg-amber-500 text-slate-950 font-medium' },
  { id: 'b_cond_shake', type: 'condition', text: 'Se Movimento detetado então:', color: 'bg-amber-500 text-slate-950 font-medium' },
  { id: 'b_act_alarm', type: 'action', text: 'Reproduzir Alarme Sonoro (Atuador)', color: 'bg-rose-500 text-white' },
  { id: 'b_act_notif', type: 'action', text: 'Enviar Notificação "Cuidado! Calor Extremo"', color: 'bg-rose-500 text-white' },
  { id: 'b_act_screen', type: 'action', text: 'Mudar Cor do Ecrã para Vermelho', color: 'bg-rose-500 text-white' },
  { id: 'b_act_sms', type: 'action', text: 'Enviar SMS de emergência com coordenadas GPS', color: 'bg-rose-600 dark:bg-rose-700 text-white font-medium' }
];

interface CodingChallenge {
  id: string;
  title: string;
  description: string;
  targetObjective: string;
  solutionSequence: string[]; // block IDs that must be gathered in order
  successMessage: string;
}

const CODE_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ch_temp',
    title: "Missão 1: Alarme Térmico Inteligente (IoT)",
    description: "Cria um algoritmo para monitorizar o sensor de temperatura do smartphone e, se estiver demasiado quente (>32ºC), fazer soar um alarme e pintar o ecrã de vermelho.",
    targetObjective: "Objetivo: Encaixa os blocos ordenados para: detetar alteração de temperatura -> avaliar se >32ºC -> soar o alarme -> pintar ecrã.",
    solutionSequence: ['b_evt_temp', 'b_cond_high', 'b_act_alarm', 'b_act_screen'],
    successMessage: "Excelente! Montaste o algoritmo de IoT com sucesso. O sensor deteta o calores (>32ºC), o processador avalia a condição e os atuadores disparam os avisos!"
  },
  {
    id: 'ch_shake',
    title: "Missão 2: Alarme Antirroubo por Movimento",
    description: "Cria uma rotina de segurança que reaja ao movimento do telefone (abanar) para enviar uma notificação de perigo e disparar um SMS de emergência.",
    targetObjective: "Objetivo: Encaixa os blocos: detetar abanar -> verificar se há movimento -> notificar perigo -> enviar SMS com GPS.",
    solutionSequence: ['b_evt_shake', 'b_cond_shake', 'b_act_notif', 'b_act_sms'],
    successMessage: "Fantástico! O acelerómetro integrado deteta o abanar físico, que desencadeia a notificação síncrona e a mensagem com metadados GPS!"
  }
];


/* -------------------------------------------------------------
   SIMULATION 2: APP PERMISSIONS AUDITOR & PRIVACY RATER
   ------------------------------------------------------------- */
interface AppPermission {
  key: string;
  label: string;
  description: string;
  isDangerousForThisApp: boolean;
  warningText: string;
}

interface SimulatedApp {
  id: string;
  name: string;
  category: string;
  emoji: string;
  iconBg: string;
  description: string;
  permissionsRequired: AppPermission[];
}

const SIMULATED_APPS: SimulatedApp[] = [
  {
    id: 'app_flashlight',
    name: "Lanterna Rápida Grátis",
    category: "Utilidade",
    emoji: "🔦",
    iconBg: "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400",
    description: "Esta aplicação alega ativar o flash LED traseiro do teu telemóvel de forma ultra-brilhante.",
    permissionsRequired: [
      {
        key: 'camera',
        label: "Acesso à Câmara / Flash",
        description: "Necessário para ligar o LED físico da câmara.",
        isDangerousForThisApp: false,
        warningText: ""
      },
      {
        key: 'contacts',
        label: "Ler Lista de Contactos",
        description: "Permite à app ver todos os teus amigos guardados.",
        isDangerousForThisApp: true,
        warningText: "Perigo! Uma lanterna não tem qualquer motivo técnico para ler os teus contactos pessoais. Isto serve para recolher e revender agendas telefónicas!"
      },
      {
        key: 'location',
        label: "Localização GPS (Sempre)",
        description: "Rastreia permanentemente onde tu estás no planeta.",
        isDangerousForThisApp: true,
        warningText: "Alerta de Privacidade! Rastrear a localização GPS para uma lanterna é um abuso de privacidade. A app pode compilar um histórico exato de todas as tuas deslocações."
      }
    ]
  },
  {
    id: 'app_calculator',
    name: "Calculadora Ultra Pro",
    category: "Educação / Matemática",
    emoji: "🧮",
    iconBg: "bg-blue-500/20 text-blue-600 dark:text-blue-400",
    description: "Uma calculadora elegante com funções científicas avançadas e gráficos em tempo real.",
    permissionsRequired: [
      {
        key: 'sms',
        label: "Ler e Enviar SMS",
        description: "Acede às tuas mensagens de texto privadas recebidas.",
        isDangerousForThisApp: true,
        warningText: "Risco Elevado! Aplicações maliciosas pedem acesso às SMS para intercetar códigos de segurança de dois fatores enviados pelo teu banco ou redes sociais."
      },
      {
        key: 'mic',
        label: "Acesso ao Microfone",
        description: "Ouve sons em segundo plano através do telefone.",
        isDangerousForThisApp: true,
        warningText: "Cuidado! Uma calculadora matemática não necessita de gravar áudio. Permitir isto deixa a aplicação em escuta ativa de conversas privadas."
      }
    ]
  },
  {
    id: 'app_map',
    name: "Roteiro de Sintra AR",
    category: "Viagens e Turismo",
    emoji: "🏰",
    iconBg: "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
    description: "Guia turístico de Sintra em tempo real usando Realidade Aumentada (RA) para projetar fadas e castelos no teu ecrã.",
    permissionsRequired: [
      {
        key: 'camera',
        label: "Acesso à Câmara",
        description: "Lê o ambiente real para sobrepor as imagens virtuais de Realidade Aumentada.",
        isDangerousForThisApp: false,
        warningText: "Legítimo: A câmara é crucial para o motor de Realidade Aumentada mapear o mundo físico."
      },
      {
        key: 'location',
        label: "Localização durante o uso",
        description: "Identifica se estás perto do Palácio da Pena para disparar os guias dinâmicos.",
        isDangerousForThisApp: false,
        warningText: "Legítimo: O GPS permite identificar em que troço de Sintra te encontras para te dar o mapa correto."
      }
    ]
  }
];


/* -------------------------------------------------------------
   SIMULATION 3: INFORMATION CREDIBILITY / FAKE NEWS DETECTOR
   ------------------------------------------------------------- */
interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  author: string;
  url: string;
  citations: string;
  excessiveAds: boolean;
  type: 'fake' | 'biased' | 'credible';
  critique: string;
}

const SIMULATED_NEWS: NewsArticle[] = [
  {
    id: 'n_1',
    title: "⚠️ ALERTA NACIONAL: Alface cura a Gripe de forma imediata! Os médicos escondem o segredo!!!",
    summary: "Uma substância secreta encontrada na alface hidropónica destrói qualquer vírus respiratório em 3 segundos. Cientistas recomendam comer 4 alfaces inteiras por hora para garantir imunidade vital.",
    author: "Autor Desconhecido (Partilhado num grupo de chat)",
    url: "www.verdades-ocultas-reais.net/alface-milagre",
    citations: "Nenhuma (Apenas diz 'cientistas de confiança provaram').",
    excessiveAds: true,
    type: 'fake',
    critique: "Esta notícia reúne todos os sinais de FAKE NEWS: 1) Título sensacionalista com exclamações e que desperta emoções de conspiração ('médicos escondem'); 2) Ausência de autor credível ou instituição científica nominada; 3) Domínio sem autoridade oficial (.net e sem histórico); 4) Anúncios excessivos para lucrar com os cliques."
  },
  {
    id: 'n_2',
    title: "Relatório de Saúde: O Impacto da Inteligência Artificial nos Diagnósticos Médicos Portugueses",
    summary: "As novas ferramentas de inteligência artificial permitiram reduzir em 40% o tempo necessário para identificar anomalias em exames de TAC no Hospital de São João, segundo dados publicados em revista da especialidade.",
    author: "Dra. Helena Fernandes, Investigadora da Universidade do Porto",
    url: "https://www.up.pt/noticias/saude-ia-diagnostico-2026",
    citations: "Análise baseada no estudo publicado no Journal of Medical Systems (2025).",
    excessiveAds: false,
    type: 'credible',
    critique: "Esta notícia é altamente CREDÍVEL: 1) Autor perito identificado com ligação institucional à Universidade do Porto; 2) Endereço seguro HTTPS hospedado sob domínio académico legítimo (up.pt); 3) Citação de literatura científica e de dados numéricos precisos sem apelar ao pânico ou sensacionalismo."
  },
  {
    id: 'n_3',
    title: "COMPRA JÁ: 'Os smartphones causam dores de cabeça imediatas e deves substituí-los por papel natural'",
    summary: "Estudo interno de empresa fabril de papel biográfico revela que usar telemóvel por mais de 5 minutos destrói as ligações cerebrais de forma permanente. Compre já o nosso caderno ecológico protetor.",
    author: "PapelEco S.A. Departamento de Vendas",
    url: "https://www.papeleco-vendas-seguras.com/blog",
    citations: "Estudo conduzido pelos próprios promotores da fábrica de papel.",
    excessiveAds: true,
    type: 'biased',
    critique: "Esta notícia está VIESADA / CONFLITO DE INTERESSES: 1) O autor é uma empresa comercial que quer vender cadernos (lucro direto da notícia); 2) O estudo não foi avaliado por cientistas externos e independentes; 3) O título utiliza imperativos sentimentais comerciais ('COMPRA JÁ') para criar receio irracional."
  }
];


export default function Simulations() {
  const [activeTab, setActiveTab] = useState<'prog' | 'perm' | 'news'>('prog');

  // Block coding state
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const [workspaceBlocks, setWorkspaceBlocks] = useState<GameBlock[]>([]);
  const [challengeResult, setChallengeResult] = useState<{ status: 'idle' | 'success' | 'fail'; message: string }>({ status: 'idle', message: '' });
  
  // App permissions state
  const [permAppIdx, setPermAppIdx] = useState(0);
  const [allowedPermKeys, setAllowedPermKeys] = useState<string[]>([]);
  const [permChecked, setPermChecked] = useState(false);
  const [permScore, setPermScore] = useState<number | null>(null);

  // News state
  const [newsIdx, setNewsIdx] = useState(0);
  const [userNewsDecision, setUserNewsDecision] = useState<'correct' | 'wrong' | null>(null);
  const [showCritique, setShowCritique] = useState(false);

  const activeChallenge = CODE_CHALLENGES[currentChallengeIdx];

  // Helper block click handlers
  const handleAddBlock = (block: GameBlock) => {
    if (workspaceBlocks.find(b => b.id === block.id)) return; // no duplicates
    setWorkspaceBlocks([...workspaceBlocks, block]);
    setChallengeResult({ status: 'idle', message: '' });
  };

  const handleRemoveBlock = (blockId: string) => {
    setWorkspaceBlocks(workspaceBlocks.filter(b => b.id !== blockId));
    setChallengeResult({ status: 'idle', message: '' });
  };

  const handleRunCode = () => {
    const sequence = workspaceBlocks.map(b => b.id);
    const expected = activeChallenge.solutionSequence;
    
    if (sequence.length === 0) {
      setChallengeResult({
        status: 'fail',
        message: 'O teu espaço de trabalho está vazio! Clica nos blocos disponíveis para estruturar o teu código.'
      });
      return;
    }

    // Check if lengths match and sequence matches exactly
    const isPerfect = sequence.length === expected.length && sequence.every((id, idx) => id === expected[idx]);

    if (isPerfect) {
      setChallengeResult({
        status: 'success',
        message: activeChallenge.successMessage
      });
    } else {
      // Analyze what went wrong
      if (sequence[0] !== expected[0]) {
        setChallengeResult({
          status: 'fail',
          message: 'Lógica incorreta: Um programa de smartphone para IoT deve sempre começar com um BLOCO DE EVENTO (ex: "Quando...") que detete o exterior.'
        });
      } else if (sequence.length < expected.length) {
        setChallengeResult({
          status: 'fail',
          message: 'Algoritmo incompleto! Identificaste o evento inicial, mas faltam blocos de tomada de decisão (Se...) ou ações de Atuadores correspondentes.'
        });
      } else {
        setChallengeResult({
          status: 'fail',
          message: 'Sequência lógica errada. Certifica-te de ordenar: 1º Evento inicial, 2º Condição lógica (Se...), e em seguida as Ações dos atuadores em resposta.'
        });
      }
    }
  };

  const handleResetWorkspace = () => {
    setWorkspaceBlocks([]);
    setChallengeResult({ status: 'idle', message: '' });
  };

  // Permissions handlers
  const currentApp = SIMULATED_APPS[permAppIdx];

  const handleTogglePermission = (key: string) => {
    if (permChecked) return;
    if (allowedPermKeys.includes(key)) {
      setAllowedPermKeys(allowedPermKeys.filter(k => k !== key));
    } else {
      setAllowedPermKeys([...allowedPermKeys, key]);
    }
  };

  const handleVerifyPermissions = () => {
    let mistakes = 0;
    
    currentApp.permissionsRequired.forEach(p => {
      // If it is dangerous, user SHOULD NOT authorize it (it should not be in allowed keys)
      // If it is safe/legitimate, user SHOULD authorize it (it should be in allowed keys)
      const allowed = allowedPermKeys.includes(p.key);
      if (p.isDangerousForThisApp && allowed) {
        mistakes++; // authorized a spy permission
      } else if (!p.isDangerousForThisApp && !allowed) {
        mistakes++; // denied a key functional permission
      }
    });

    const totalPerms = currentApp.permissionsRequired.length;
    const score = Math.max(0, Math.round(((totalPerms - mistakes) / totalPerms) * 100));
    
    setPermScore(score);
    setPermChecked(true);
  };

  const handleNextApp = () => {
    setPermChecked(false);
    setAllowedPermKeys([]);
    setPermScore(null);
    setPermAppIdx((prev) => (prev + 1) % SIMULATED_APPS.length);
  };

  // News Handlers
  const currentNews = SIMULATED_NEWS[newsIdx];

  const handleNewsChoice = (choice: 'fake' | 'biased' | 'credible') => {
    if (choice === currentNews.type) {
      setUserNewsDecision('correct');
    } else {
      setUserNewsDecision('wrong');
    }
    setShowCritique(true);
  };

  const handleNextNews = () => {
    setUserNewsDecision(null);
    setShowCritique(false);
    setNewsIdx((prev) => (prev + 1) % SIMULATED_NEWS.length);
  };


  return (
    <div id="simulations-hub-container" className="space-y-8">
      {/* Simulation Selector Headers */}
      <div id="sim-tabs" className="grid grid-cols-1 md:grid-cols-3 gap-3 p-2 bg-slate-100 dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
        <button
          id="btn-tab-prog"
          onClick={() => setActiveTab('prog')}
          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium ${
            activeTab === 'prog'
              ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-md transform hover-translate-y-0.5'
              : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/30'
          }`}
        >
          <Cpu className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="text-sm font-bold leading-normal">Algoritmia e Motores</div>
            <div className="text-[11px] opacity-75">Sensores e Blocos Lógicos</div>
          </div>
        </button>

        <button
          id="btn-tab-perm"
          onClick={() => setActiveTab('perm')}
          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium ${
            activeTab === 'perm'
              ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-md transform hover-translate-y-0.5'
              : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/30'
          }`}
        >
          <Lock className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="text-sm font-bold leading-normal">Auditor de Privacidade</div>
            <div className="text-[11px] opacity-75">Configurar Permissões de Apps</div>
          </div>
        </button>

        <button
          id="btn-tab-news"
          onClick={() => setActiveTab('news')}
          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium ${
            activeTab === 'news'
              ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-md transform hover-translate-y-0.5'
              : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/30'
          }`}
        >
          <Search className="w-5 h-5 flex-shrink-0" />
          <div className="text-left">
            <div className="text-sm font-bold leading-normal">Investigador de Fontes</div>
            <div className="text-[11px] opacity-75">Caçador de Fake News e Viés</div>
          </div>
        </button>
      </div>

      {/* Main Container Simulation Render */}
      <div id="active-sim-card" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
        <AnimatePresence mode="wait">
          {/* SIMULATION 1: BLOCK PROGRAMMING */}
          {activeTab === 'prog' && (
            <motion.div
              key="prog-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div id="prog-header" className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                <div>
                  <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    Domínio 4: Criar e Inovar
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-950 dark:text-white mt-1.5 flex items-center gap-2">
                    Programador de Apps por Blocos <span className="text-xs text-slate-400">v1.2</span>
                  </h3>
                </div>
                {/* Challenge selector dropdown */}
                <div className="flex items-center gap-2">
                  <label htmlFor="mission-select" className="text-xs font-medium text-slate-500">Missão:</label>
                  <select
                    id="mission-select"
                    value={currentChallengeIdx}
                    onChange={(e) => {
                      setCurrentChallengeIdx(Number(e.target.value));
                      setWorkspaceBlocks([]);
                      setChallengeResult({ status: 'idle', message: '' });
                    }}
                    className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border-none rounded-xl text-xs font-medium py-2 px-3 shadow-sm focus:ring-2 focus:ring-indigo-500"
                  >
                    {CODE_CHALLENGES.map((ch, idx) => (
                      <option key={ch.id} value={idx}>{ch.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Challenge description box */}
              <div id="objective-box" className="bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/30 rounded-2xl p-4 flex gap-3">
                <Sliders className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{activeChallenge.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{activeChallenge.description}</p>
                  <p className="text-xs font-mono font-medium text-indigo-600 dark:text-indigo-400 bg-white/60 dark:bg-slate-900/60 p-2 rounded-xl mt-2 border border-indigo-100/10">
                    {activeChallenge.targetObjective}
                  </p>
                </div>
              </div>

              <div id="editor-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Side: Available blocks palette */}
                <div id="palette-col" className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <span>📦 Blocos de Código Disponíveis</span>
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-950/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/40 space-y-2 max-h-[380px] overflow-y-auto">
                    {AVAILABLE_BLOCKS.map(block => {
                      const isAdded = workspaceBlocks.some(b => b.id === block.id);
                      return (
                        <button
                          key={block.id}
                          id={`block-palette-${block.id}`}
                          disabled={isAdded}
                          onClick={() => handleAddBlock(block)}
                          className={`w-full text-left p-3.5 rounded-xl border border-transparent text-xs text-slate-100 font-mono transition flex justify-between items-center ${block.color} ${
                            isAdded 
                              ? 'opacity-40 cursor-not-allowed scale-95 saturate-50' 
                              : 'cursor-pointer hover:shadow hover:-translate-y-0.5 shadow-sm active:scale-95'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${block.type === 'event' ? 'bg-indigo-300' : block.type === 'condition' ? 'bg-slate-900' : 'bg-red-300'}`} />
                            {block.text}
                          </span>
                          {!isAdded && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-md font-sans">Adicionar +</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Center / Right Side: Active Workspace & Logic Flow */}
                <div id="workspace-col" className="lg:col-span-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      🔄 Teu Algoritmo (Espaço de Trabalho)
                    </p>
                    {workspaceBlocks.length > 0 && (
                      <button 
                        id="btn-clear-workspace"
                        onClick={handleResetWorkspace} 
                        className="text-xs text-slate-400 hover:text-red-500 transition flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Limpar
                      </button>
                    )}
                  </div>

                  <div className="bg-slate-100 dark:bg-slate-950 rounded-2xl p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 min-h-[280px] flex flex-col justify-between">
                    {workspaceBlocks.length === 0 ? (
                      <div className="m-auto text-center py-8 space-y-2">
                        <Smartphone className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
                        <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                          Adiciona blocos à esquerda para estruturar o fluxo do teu programa!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {workspaceBlocks.map((block, idx) => (
                          <div
                            key={block.id}
                            id={`workspace-block-${block.id}`}
                            className={`p-3 rounded-xl text-xs font-mono flex items-center justify-between border shadow-sm transition transform hover:scale-[1.01] ${block.color}`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="text-slate-300 font-sans text-[11px] bg-black/10 px-1.5 py-0.5 rounded-md">#{idx + 1}</span>
                              <span>{block.text}</span>
                            </span>
                            <button
                              id={`btn-remove-${block.id}`}
                              onClick={() => handleRemoveBlock(block.id)}
                              className="text-[10px] bg-black/10 hover:bg-black/20 text-white rounded-full p-1.5 leading-none transition"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Simulation Console actions */}
                    <div className="border-t border-slate-200 dark:border-slate-800/80 pt-4 mt-4 flex gap-2">
                      <button
                        id="btn-run-code"
                        onClick={handleRunCode}
                        className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3.5 px-4 rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-indigo-600/10 active:scale-95"
                      >
                        <Play className="w-4 h-4 fill-current" /> Executar na App
                      </button>
                    </div>
                  </div>
                </div>

                {/* Rightmost: Virtual Smartphone Simulator Screen */}
                <div id="phone-col" className="lg:col-span-3 flex flex-col items-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 self-start mb-4">
                    📱 Simulador de Smartphone
                  </p>
                  
                  {/* Smartphone Frame mockup */}
                  <div className="w-[180px] h-[360px] bg-slate-900 border-[6px] border-slate-800 rounded-[35px] relative shadow-lg flex flex-col overflow-hidden">
                    {/* Top Speaker pill */}
                    <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 w-12 h-2.5 bg-slate-800 rounded-full z-10" />
                    
                    {/* Screen Canvas area */}
                    <div className={`flex-1 p-3 flex flex-col justify-between transition-colors duration-500 ${
                      challengeResult.status === 'success' 
                        ? (currentChallengeIdx === 0 ? 'bg-red-600 text-white' : 'bg-slate-900 text-slate-100')
                        : 'bg-slate-950 text-slate-300'
                    }`}>
                      {/* Top status bar */}
                      <div className="flex justify-between items-center text-[10px] opacity-70 font-mono pt-1.5">
                        <span>12:00</span>
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>TIC 5G</span>
                        </div>
                      </div>

                      {/* Display Screen Body */}
                      <div className="my-auto text-center space-y-3">
                        {challengeResult.status === 'success' ? (
                          <div className="space-y-2 animate-bounce">
                            {currentChallengeIdx === 0 ? (
                              <>
                                <AlertTriangle className="w-9 h-9 mx-auto text-yellow-300 animate-pulse" />
                                <p className="text-[11px] font-bold tracking-tight">CUIDADO! TEMPERATURA CRÍTICA 34.5 ºC</p>
                                <p className="text-[9px] bg-black/30 py-1 px-1.5 rounded-md text-yellow-200">Alarme Ativo! 🔊</p>
                              </>
                            ) : (
                              <>
                                <ShieldAlert className="w-9 h-9 mx-auto text-rose-500" />
                                <p className="text-[11px] font-bold tracking-tight">ALERTA ANTIRROUBO DISPARADO</p>
                                <p className="text-[9px] bg-black/40 py-1.5 px-2 rounded-md font-mono">SMS com GPS enviado para o Diretor de Turma!</p>
                              </>
                            )}
                          </div>
                        ) : challengeResult.status === 'fail' ? (
                          <div className="space-y-1.5 p-2 bg-slate-900 border border-red-500/30 rounded-xl">
                            <ShieldAlert className="w-6 h-6 text-red-500 mx-auto" />
                            <p className="text-[9px] text-red-400 font-mono">Erro lógico compilador: Fluxo interrompido.</p>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="w-8 h-8 rounded-full bg-slate-800/80 mx-auto flex items-center justify-center animate-pulse">
                              <Compass className="w-4 h-4 text-slate-400" />
                            </div>
                            <p className="text-[10px] text-slate-400 font-mono">À escuta de eventos dos sensores digitais...</p>
                          </div>
                        )}
                      </div>

                      {/* Home navigation pill indicator */}
                      <div className="w-14 h-1 bg-slate-800 rounded-full mx-auto mb-1" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Output Box Below */}
              {challengeResult.status !== 'idle' && (
                <div 
                  id="challenge-feedback-box" 
                  className={`p-4 rounded-2xl border flex gap-3 ${
                    challengeResult.status === 'success' 
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300' 
                      : 'bg-red-50 dark:bg-red-950/20 border-red-100 dark:border-red-900/30 text-red-800 dark:text-red-300'
                  }`}
                >
                  {challengeResult.status === 'success' ? (
                    <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0" />
                  )}
                  <div className="space-y-1.5 text-xs">
                    <p className="font-bold">{challengeResult.status === 'success' ? '🚀 Missão Cumprida!' : '⚠️ Erro de Algoritmo'}</p>
                    <p>{challengeResult.message}</p>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* SIMULATION 2: APP PERMISSIONS AND PRIVACY */}
          {activeTab === 'perm' && (
            <motion.div
              key="perm-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div id="perm-header" className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-5">
                <div>
                  <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    Domínio 1: Segurança e Privacidade
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-950 dark:text-white mt-1.5">
                    Auditor de Permissões de Dispositivos Móveis
                  </h3>
                </div>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono px-2.5 py-1 rounded-lg">
                  App {permAppIdx + 1} de {SIMULATED_APPS.length}
                </span>
              </div>

              <div id="perm-body-layout" className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left Side: App Profile & Description */}
                <div id="perm-app-profile" className="md:col-span-5 bg-slate-50 dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm ${currentApp.iconBg}`}>
                      {currentApp.emoji}
                    </div>
                    <div>
                      <h4 className="text-md font-bold text-slate-900 dark:text-white leading-tight">{currentApp.name}</h4>
                      <p className="text-xs text-slate-500 font-medium">{currentApp.category}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-900 p-3.5 rounded-xl">
                    {currentApp.description}
                  </p>

                  <div className="bg-red-500/10 dark:bg-red-500/5 border border-red-500/20 p-3 rounded-xl text-[11px] text-red-600 dark:text-red-400 leading-relaxed font-sans">
                    <strong>Missão do Aluno:</strong> Configura nos interruptores abaixo quais as permissões que vais <strong>CONCEDER (Ativar)</strong> ou <strong>REJEITAR (Desativar)</strong>. Pensa bem em quais são tecnicamente legítimas ou abusivas do ponto de vista de segurança das TIC!
                  </div>
                </div>

                {/* Right Side: Interactive Permission Switches */}
                <div id="perm-switches" className="md:col-span-7 space-y-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">🔒 Definições de Permissões Rápidas:</p>
                  
                  <div className="space-y-3">
                    {currentApp.permissionsRequired.map(p => {
                      const isAllowed = allowedPermKeys.includes(p.key);
                      return (
                        <div
                          key={p.key}
                          id={`perm-card-${p.key}`}
                          onClick={() => handleTogglePermission(p.key)}
                          className={`p-4 rounded-xl border transition flex items-center justify-between cursor-pointer ${
                            isAllowed 
                              ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-500/30' 
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                          }`}
                        >
                          <div className="space-y-1 pr-6">
                            <div className="flex items-center gap-2">
                              {isAllowed ? (
                                <Eye className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <EyeOff className="w-4 h-4 text-slate-400" />
                              )}
                              <span className="text-xs font-bold text-slate-900 dark:text-white">{p.label}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{p.description}</p>
                          </div>

                          {/* Toggle switch slider button */}
                          <div 
                            className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 ease-in-out flex-shrink-0 ${
                              isAllowed ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                            }`}
                          >
                            <div 
                              className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 ease-in-out shadow-sm transform ${
                                isAllowed ? 'translate-x-5' : 'translate-x-0'
                              }`} 
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 flex gap-4">
                    <button
                      id="btn-verify-perms"
                      disabled={permChecked}
                      onClick={handleVerifyPermissions}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3.5 rounded-xl transition shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Instalar Aplicação com Segurança
                    </button>
                    {permChecked && (
                      <button
                        id="btn-next-app"
                        onClick={handleNextApp}
                        className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold px-5 py-3.5 rounded-xl transition flex items-center gap-2 active:scale-95"
                      >
                        Próxima App <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Verified Output Score Card */}
              {permChecked && permScore !== null && (
                <div id="perm-score-report" className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow ${
                        permScore >= 80 ? 'bg-emerald-500' : permScore >= 50 ? 'bg-yellow-500' : 'bg-rose-500'
                      }`}>
                        {permScore}%
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white">Auditório de Privacidade Completado</h5>
                        <p className="text-xs text-slate-500">Taxa de decisão de ética e proteção de dispositivos móveis.</p>
                      </div>
                    </div>
                    <p className="text-xs font-mono font-bold text-slate-400">STATUS: INSTALAÇÃO TERMINADA</p>
                  </div>

                  {/* Feedback summary checks */}
                  <div className="space-y-3">
                    {currentApp.permissionsRequired.map(p => {
                      const allowed = allowedPermKeys.includes(p.key);
                      const isMistake = (p.isDangerousForThisApp && allowed) || (!p.isDangerousForThisApp && !allowed);
                      
                      return (
                        <div 
                          key={p.key} 
                          className={`p-3.5 rounded-xl text-xs flex gap-3 ${
                            isMistake 
                              ? 'bg-rose-50/80 dark:bg-rose-950/25 border border-rose-100/10 text-rose-900 dark:text-rose-300' 
                              : 'bg-emerald-50/80 dark:bg-emerald-950/25 border border-emerald-100/10 text-emerald-950 dark:text-emerald-300'
                          }`}
                        >
                          {isMistake ? (
                            <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                          ) : (
                            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          )}
                          <div className="space-y-1">
                            <p className="font-bold">
                              {p.label}: {allowed ? 'Autorizado (ON)' : 'Rejeitado (OFF)'} — {isMistake ? 'Decisão Incorreta!' : 'Decisão Segura!'}
                            </p>
                            {isMistake && <p className="leading-relaxed text-slate-600 dark:text-slate-400">{p.warningText}</p>}
                            {!isMistake && !p.isDangerousForThisApp && <p className="text-slate-500 leading-normal">Excelente autorizar. Sem este recurso genuíno, a app não consegue funcionar de todo.</p>}
                            {!isMistake && p.isDangerousForThisApp && <p className="text-slate-500 leading-normal">Muitos parabéns por bloquear! Rejeitar esta permissão resguarda a tua privacidade contra espionagem e publicidade direcionada.</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* SIMULATION 3: INFORMATION CREDIBILITY / FAKE NEWS DETECTOR */}
          {activeTab === 'news' && (
            <motion.div
              key="news-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div id="news-header" className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-5">
                <div>
                  <span className="bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    Domínio 2: Investigar e Pesquisar Online
                  </span>
                  <h3 className="text-xl font-bold font-sans text-slate-950 dark:text-white mt-1.5">
                    Analisador de Qualidade e Credibilidade de Informação
                  </h3>
                </div>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono px-2.5 py-1 rounded-lg">
                  Artigo {newsIdx + 1} de {SIMULATED_NEWS.length}
                </span>
              </div>

              {/* Simulated Article Layout */}
              <div id="simulated-browser-card" className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 shadow-sm">
                {/* Browser address bar */}
                <div className="bg-slate-200/60 dark:bg-slate-900/80 px-4 py-2.5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="bg-white dark:bg-slate-850 px-4 py-1 rounded-md text-[10px] font-mono text-slate-500 w-[60%] text-center truncate shadow-inner flex items-center justify-center gap-1.5">
                    <Lock className="w-2.5 h-2.5 text-emerald-500" /> {currentNews.url}
                  </div>
                  <span className="w-4 h-4" />
                </div>

                {/* Article Content Area */}
                <div className="p-6 bg-white dark:bg-slate-900 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white hover:text-indigo-600 cursor-pointer">
                      {currentNews.title}
                    </h4>
                    <div className="flex items-center justify-between gap-4 text-[10px] text-slate-400 font-medium pb-2 border-b border-slate-100 dark:border-slate-800">
                      <span>👤 {currentNews.author}</span>
                      <span>📅 Atualizado recentemente</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-serif bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-dotted border-slate-200 dark:border-slate-800 pb-5">
                    "{currentNews.summary}"
                  </p>

                  {/* Metadata and Citations indicators */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-900/60 font-mono">
                      <strong>Citações Bibliográficas:</strong> {currentNews.citations}
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-900/60 font-mono">
                      <strong>Anúncios Excessivos:</strong> {currentNews.excessiveAds ? "SIM, cheia de pop-ups piscantes" : "NÃO, site institucional limpo"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons decision */}
              {!showCritique ? (
                <div id="news-decisions-panel" className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Como deves classificar este artigo?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      id="btn-choice-fake"
                      onClick={() => handleNewsChoice('fake')}
                      className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs py-4.5 px-4 rounded-xl transition flex flex-col items-center gap-1 shadow-md shadow-rose-500/10 active:scale-95"
                    >
                      <AlertTriangle className="w-5 h-5 text-white" />
                      <span>Sinalizar como Fake News</span>
                    </button>
                    <button
                      id="btn-choice-biased"
                      onClick={() => handleNewsChoice('biased')}
                      className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold text-xs py-4.5 px-4 rounded-xl transition flex flex-col items-center gap-1 shadow-md shadow-yellow-500/10 active:scale-95"
                    >
                      <Sliders className="w-5 h-5 text-slate-950" />
                      <span>Informação Viesada</span>
                    </button>
                    <button
                      id="btn-choice-credible"
                      onClick={() => handleNewsChoice('credible')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-4.5 px-4 rounded-xl transition flex flex-col items-center gap-1 shadow-md shadow-emerald-500/10 active:scale-95"
                    >
                      <CheckCircle className="w-5 h-5 text-white" />
                      <span>Partilhar / Credível</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Interactive Feedback panel critique */
                <div id="news-critique-panel" className="space-y-4">
                  <div className={`p-4 rounded-xl border flex gap-3 ${
                    userNewsDecision === 'correct' 
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300' 
                      : 'bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/30 text-rose-850 dark:text-rose-300'
                  }`}>
                    {userNewsDecision === 'correct' ? (
                      <Award className="w-7 h-7 text-emerald-500 flex-shrink-0 animate-bounce" />
                    ) : (
                      <AlertTriangle className="w-7 h-7 text-red-500 flex-shrink-0" />
                    )}
                    <div className="text-xs space-y-1">
                      <p className="font-bold">
                        {userNewsDecision === 'correct' 
                          ? "Parabéns! Identificaste o artigo perfeitamente pelo olhar científico das TIC!" 
                          : "Ups! Erraste o veredicto crítico da fonte."}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed mt-2 p-3 bg-white dark:bg-slate-900 rounded-lg">
                        <strong>Relatório Crítico:</strong> {currentNews.critique}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-xl">
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-sky-500" />
                      Lembra-te sempre de cruzar fontes e verificar URLs fidedignos antes de partilhar!
                    </p>
                    <button
                      id="btn-next-news"
                      onClick={handleNextNews}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 active:scale-95 shadow-md shadow-indigo-600/10"
                    >
                      Seguinte <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
