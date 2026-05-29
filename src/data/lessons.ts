/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, DomainMeta } from '../types';

export const DOMAINS: DomainMeta[] = [
  {
    id: 1,
    title: "Segurança, Responsabilidade e Respeito",
    description: "Configuração de privacidade, segurança móvel, tecnologias emergentes e direitos de autor.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/20",
    borderColor: "border-emerald-100 dark:border-emerald-900/30",
    emoji: "🛡️"
  },
  {
    id: 2,
    title: "Investigar e Pesquisar",
    description: "Métodos de pesquisa avançada, análise crítica de fontes de dados e combate à desinformação.",
    color: "text-sky-500",
    bgColor: "bg-sky-50 dark:bg-sky-950/20",
    borderColor: "border-sky-100 dark:border-sky-900/30",
    emoji: "🔍"
  },
  {
    id: 3,
    title: "Colaborar e Comunicar",
    description: "Ferramentas de comunicação síncrona/assíncrona, trabalho de equipa e netiqueta.",
    color: "text-purple-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
    borderColor: "border-purple-100 dark:border-purple-900/30",
    emoji: "🤝"
  },
  {
    id: 4,
    title: "Criar e Inovar",
    description: "Algoritmia, programação de aplicações móveis, Internet das Coisas e visualização de dados.",
    color: "text-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/20",
    borderColor: "border-amber-100 dark:border-amber-900/30",
    emoji: "💡"
  }
];

export const LESSONS: Lesson[] = [
  {
    id: "l1_seguranca_moveis",
    domainId: 1,
    title: "Segurança em Dispositivos Móveis",
    shortDescription: "Aprende a proteger o teu smartphone, evitar riscos em redes Wi-Fi públicas e selecionar apps com segurança.",
    emoji: "📱",
    content: [
      {
        sectionTitle: "1. Riscos de Acesso em Redes Públicas",
        paragraphs: [
          "Os smartphones estão constantemente ligados à Internet. Quando te ligas a uma rede Wi-Fi gratuita no café, aeroporto ou escola, deves ter o máximo cuidado. Estas redes públicas e abertas podem ser monitorizadas por atacantes que interceptam os teus dados pessoais, palavras-passe e conversas.",
          "Para te protegeres, evita aceder a contas bancárias ou realizar compras ligado a redes públicas. Se necessário, utiliza sempre uma ligação de rede privada virtual (VPN) para encriptar o tráfego."
        ],
        tips: [
          "Mantém o Wi-Fi e o Bluetooth desativados quando não precisares deles.",
          "Prefere usar os teus dados móveis (4G/5G) em vez de redes públicas sem palavra-passe."
        ]
      },
      {
        sectionTitle: "2. Instalação Segura de Aplicações",
        paragraphs: [
          "A principal regra de segurança para smartphones é instalar apenas aplicações vindas de lojas oficiais (Google Play Store para Android ou App Store para iOS). Aplicações obtidas em sites de terceiros (ficheiros APK) têm alta probabilidade de conter vírus ou malware.",
          "Mas atenção: mesmo nas lojas oficiais, deves ler as opiniões de outros utilizadores, verificar quem é o programador oficial e analisar a quantidade de transferências antes de clicar em instalar."
        ],
        conceptChecks: [
          {
            question: "Qual é o procedimento mais seguro ao instalar uma nova app no teu telemóvel?",
            options: [
              "Transferir o ficheiro APK de um fórum recomendado por amigos com ofertas gratuitas.",
              "Instalar da loja oficial de aplicações, analisando críticas de utilizadores e autorizações requeridas.",
              "Desativar o antivírus móvel para facilitar a instalação rápida."
            ],
            correctAnswer: 1,
            explanation: "As lojas oficiais aplicam filtros de segurança, mas ainda assim deves verificar críticas e as permissões de acesso da própria aplicação para evitar abusos de dados."
          }
        ]
      }
    ]
  },
  {
    id: "l1_privacidade",
    domainId: 1,
    title: "Privacidade e Configuração do Dispositivo",
    shortDescription: "Compreende como as apps usam a tua localização, câmara e microfone, e assume o controlo dos teus dados.",
    emoji: "🔒",
    content: [
      {
        sectionTitle: "1. O Perigo das Permissões Excessivas",
        paragraphs: [
          "Sempre que instalas uma aplicação, ela solicita autorização para aceder a recursos do teu smartphone. Por exemplo, um jogo de carros precisa de aceder aos teus contactos ou à tua câmara? Claramente não!",
          "Esta verificação de critérios de seleção é fundamental. Aceder em demasia ao teu microfone, contactos ou ficheiros pessoais constitui um risco severo para a tua privacidade e segurança."
        ],
        tips: [
          "Faz uma auditoria periódica às definições do telemóvel: Definições > Privacidade > Gestor de Permissões.",
          "Escolha sempre 'Apenas durante o uso da aplicação' para permissões críticas de localização."
        ]
      },
      {
        sectionTitle: "2. Georreferenciação e Metadados",
        paragraphs: [
          "A georreferenciação em tempo real permite que aplicações de mapas te guiem, mas também cria um diário exato de todos os locais onde vais. Além disso, quando tiras uma fotografia com a localização ativada, as coordenadas GPS são guardadas nos metadados da imagem (dados EXIF). Ao partilhares a foto online, podes estar a revelar onde moras ou onde estudas."
        ],
        conceptChecks: [
          {
            question: "O que são metadados de georreferenciação numa fotografia tirada pelo telemóvel?",
            options: [
              "Efeitos visuais aplicados para melhorar as cores da imagem.",
              "Informações invisíveis ocultas na imagem que contêm a data, hora e coordenadas geográficas exatas de onde foi tirada.",
              "O nome da marca e fornecedor do sensor fotográfico."
            ],
            correctAnswer: 1,
            explanation: "Os metadados (como dados EXIF) guardam informações espaciais de GPS. Partilhar estas fotos sem limpar os metadados pode revelar a tua localização física a estranhos."
          }
        ]
      }
    ]
  },
  {
    id: "l1_direitos_autor",
    domainId: 1,
    title: "Direitos de Autor e Licenciamento",
    shortDescription: "Aprende a diferença entre Copyright e Creative Commons para poder usar e partilhar recursos legais.",
    emoji: "⚖️",
    content: [
      {
        sectionTitle: "1. O que é o Direito de Autor (Copyright)?",
        paragraphs: [
          "Qualquer obra intelectual criada (texto, música, vídeo, foto, código informática) está automaticamente protegida por Direitos de Autor. Isto significa que não podes simplesmente copiar uma imagem do Google Imagens e usá-la no site da tua escola sem autorização prévia, sob pena de estares a violar a propriedade intelectual do criador original.",
          "O plágio e a pirataria digital são infrações graves de ética e de lei em ambientes digitais."
        ]
      },
      {
        sectionTitle: "2. As Licenças Creative Commons (CC)",
        paragraphs: [
          "Para facilitar a partilha e criação, muitos autores usam as licenças Creative Commons (CC). Estas licenças permitem que uses as obras gratuitamente sob certas condições, identificadas por símbolos fáceis de ler:",
          "• BY (Atribuição): Deves dar os créditos ao autor original.",
          "• NC (Não Comercial): Não podes usar para ganhar dinheiro.",
          "• ND (Sem Derivações): Não podes alterar a obra de forma alguma.",
          "• SA (Partilha Igual): Deves licenciar o teu novo produto sob a mesma licença do original."
        ],
        tips: [
          "Quando procuras fotos, usa filtros de pesquisa como 'Licenças Creative Commons' ou bancos de imagem grátis como Unsplash e Pixabay.",
          "Lembra-te de referenciar sempre o autor, mesmo em trabalhos escolares!"
        ],
        conceptChecks: [
          {
            question: "Se vires uma imagem online com uma licença 'CC BY-NC', o que podes fazer?",
            options: [
              "Usar a imagem livremente no teu negócio próprio e vendê-la.",
              "Usar a imagem num trabalho escolar, desde que indiques quem é o autor original e não tenhas lucro com ela.",
              "Mudar os tons da imagem, assinar com o teu nome e publicá-la."
            ],
            correctAnswer: 1,
            explanation: "BY-NC exige a Atribuição (BY) do autor original e proíbe a utilização Comercial (NC). O trabalho escolar é não comercial, pelo que é permitido dadas as referidas menções."
          }
        ]
      }
    ]
  },
  {
    id: "l1_tech_emergentes",
    domainId: 1,
    title: "Tecnologias Emergentes e Sociedade",
    shortDescription: "Explora o impacto da Inteligência Artificial, Realidade Virtual e Aumentada no nosso dia a dia.",
    emoji: "🤖",
    content: [
      {
        sectionTitle: "1. Inteligência Artificial (IA)",
        paragraphs: [
          "A Inteligência Artificial já faz parte do teu quotidiano através de algoritmos de recomendação no YouTube, tradutores automáticos eficazes e assistentes virtuais de voz. A IA baseia-se na análise de milhões de dados para tomar decisões inteligentes e prever ações.",
          "Isto traz grandes vantagens, como diagnósticos médicos rápidos, mas também desafios de ética: pode haver a criação de preconceitos em algoritmos (bias), eliminação de certos postos de trabalho e a proliferação das chamadas 'Deepfakes' (vídeos e vozes clonadas falsas)."
        ]
      },
      {
        sectionTitle: "2. Realidade Virtual (RV) e Aumentada (RA)",
        paragraphs: [
          "A Realidade Virtual (VR) mergulha-te num ambiente físico inteiramente simulado por computador através de óculos especiais (como visitas virtuais a planetas longínquos no contexto escolar).",
          "Já a Realidade Aumentada (AR) sobrepõe elementos digitais (gráficos, 3D) por cima da câmara do teu mundo real físico em tempo real (como no jogo Pokémon Go ou em filtros de redes sociais). Ambientes mistos oferecem excelentes oportunidades na educação médica e na engenharia civil!"
        ],
        conceptChecks: [
          {
            question: "Qual é a principal diferença entre Realidade Virtual (RV) e Realidade Aumentada (RA)?",
            options: [
              "A RV projeta elementos virtuais no mundo real visível, enquanto a RA funciona apenas sem ecrã.",
              "A RV isola o utilizador num ambiente simulado imersivo; a RA adiciona elementos virtuais no topo do ambiente real.",
              "Não há diferença técnica, são nomenclaturas comerciais idênticas."
            ],
            correctAnswer: 1,
            explanation: "A RV simula um mundo inteiramente novo (completa imersão), enquanto a RA mistura o mundo real com projeções adicionais virtuais através de lentes ou câmaras."
          }
        ]
      }
    ]
  },
  {
    id: "l2_pesquisa",
    domainId: 2,
    title: "Estratégias de Investigação e Pesquisa Eficaz",
    shortDescription: "Domina as técnicas que os profissionais usam para encontrar qualquer coisa de forma rápida através do Google.",
    emoji: "🎯",
    content: [
      {
        sectionTitle: "1. Definir Palavras-Chave e Objetivos",
        paragraphs: [
          "Pesquisar eletronicamente não é apenas escrever perguntas em linguagem coloquial. Para seres eficaz, deves identificar os termos centrais (palavras-chave) necessários ao teu projeto.",
          "Por exemplo, em vez de escreveres 'quais foram as coisas que o eustáquio andou a inventar para a informática?', deves procurar especificando os termos-chave mais significativos: 'Eustáquio informática invenções'."
        ]
      },
      {
        sectionTitle: "2. Operadores de Pesquisa do Google",
        paragraphs: [
          "Podes usar ferramentas avançadas para filtrar resultados indesejados diretamente na barra de pesquisa do Google:",
          "• Aspas \"termo exato\": Procura a frase na ordem exata indicada.",
          "• Sinal de Menos -termo: Retira todos os resultados que contenham essa palavra indesejada (ex: virus -biologia para vírus de computador).",
          "• site:dominio: Limita a pesquisa a um site específico (ex: inteligência artificial site:gov.pt).",
          "• filetype:extensao: Filtra os resultados pelo formato de ficheiro desejado (ex: diretrizes TIC filetype:pdf)."
        ],
        tips: [
          "Fórmula questões simples que segmentem o tema de estudo.",
          "Utilize o filtro por data para obter apenas dados atualizados e pertinentes sobre tecnologias inovadoras."
        ],
        conceptChecks: [
          {
            question: "Se quiseres pesquisar faturas em formato PDF no site oficial do governo português, que termos de pesquisa deves usar?",
            options: [
              "faturas pdf site governo nacional",
              "faturas filetype:pdf site:gov.pt",
              "procurar faturas apenas governamentais em pdf"
            ],
            correctAnswer: 1,
            explanation: "Os filtros estruturados 'filetype:pdf' e 'site:gov.pt' forçam o motor de pesquisa a devolver apenas ficheiros PDF originados de domínios públicos de Portugal."
          }
        ]
      }
    ]
  },
  {
    id: "l2_credibilidade_fontes",
    domainId: 2,
    title: "Análise Crítica e Credibilidade de Fontes",
    shortDescription: "Aprende a detetar desinformação e boatos online avaliando criticamente os sites que visitas.",
    emoji: "🔎",
    content: [
      {
        sectionTitle: "1. Como Avaliar Crítica de Fontes",
        paragraphs: [
          "Nem tudo o que está na Internet é real. Para saberes se um texto digital é credível, deves aplicar métodos de verificação baseados em perguntas cruciais:",
          "• Quem é o autor? Ele é perito na matéria? Há uma instituição fidedigna a apoiar a página?",
          "• Qual é a data de publicação? A informação está obsoleta e ultrapassada?",
          "• A informação é fundamentada? Apresenta referências, hiperligações e fontes sólidas de dados científicos?",
          "• O site tem anúncios excessivos, aspetos de clickbait sensacionalistas ou erros sistemáticos de ortografia?"
        ],
        tips: [
          "Cruza sempre as informações! Se uma notícia bombástica aparece apenas num site desconhecido e nenhum jornal de referência a noticia, o mais provável é ser falsa (Fake News)."
        ]
      },
      {
        sectionTitle: "2. Detetar Fake News",
        paragraphs: [
          "As Fake News (notícias falsas) são estruturadas de forma deliberada com o objetivo de obter visualizações fáceis (lucro publicitário) ou manipular a opinião pública.",
          "Muitas vezes usam fotos antigas descontextualizadas ou títulos exagerados para desencadear reações emocionais fortes (raiva ou indignação). Como estudante e cidadão interveniente, deves contrariar de forma ética a propagação de mentiras online, não partilhando links suspeitos."
        ],
        conceptChecks: [
          {
            question: "Qual deste critérios indica que um site científico online tem grande probabilidade de ser credível?",
            options: [
              "Possuir títulos enormes a vermelho, com exclamações, afirmando que a ciência tradicional mente aos cidadãos.",
              "Apresentar autoria clara de investigadores associados a universidades, data recente de atualização e lista de fontes bibliográficas.",
              "Ter milhares de partilhas em fóruns informais de redes sociais."
            ],
            correctAnswer: 1,
            explanation: "Autoria académica identificada, citações e listagem clara de bibliografias são os pilares de credibilidade estruturada da escrita científica digital."
          }
        ]
      }
    ]
  },
  {
    id: "l3_comunicar",
    domainId: 3,
    title: "Modelos de Colaboração e Netiqueta",
    shortDescription: "Desenvolve competências digitais para trabalhar em equipa online com respeito e eficácia.",
    emoji: "💬",
    content: [
      {
        sectionTitle: "1. Comunicação Síncrona vs. Assíncrona",
        paragraphs: [
          "No trabalho à distância ou escolar colaborativo, utilizas dois métodos centrais:",
          "• Comunicação Síncrona: Ocorre em tempo real. Os intervenientes estão ligados ao mesmo tempo (ex: videochamadas em Zoom/Teams, canais de chat dinâmicos).",
          "• Comunicação Assíncrona: Ocorre com desfasamento temporal. Não exige resposta imediata dos intervenientes (ex: correio eletrónico/Gmail, comentários em documentos partilhados, fóruns virtuais).",
          "Saber selecionar o meio mais adequado ao ritmo de trabalho é excelente para manter a autonomia pessoal e a produtividade do grupo."
        ]
      },
      {
        sectionTitle: "2. Regras de Conduta e Netiqueta",
        paragraphs: [
          "A Netiqueta é o conjunto de regras de etiqueta e civismo aplicadas ao uso da Internet e de meios eletrónicos. O respeito mútuo em ambientes virtuais é fulcral:",
          "• Evita escrever em letras maiúsculas! EM PORTUGUÊS DIGITAL, MAIÚSCULAS EXPRESSAM QUE ESTÁS A GRITAR.",
          "• Não propagues boatos, agressões virtuais ou discursos de ódio (Ciberbullying).",
          "• Respeita a privacidade dos outros: nunca publiques fotos de colegas seus sem consentimento expresso dos mesmos."
        ],
        conceptChecks: [
          {
            question: "Qual das opções representa uma boa prática de Netiqueta num e-mail formal?",
            options: [
              "Escrever tudo em maiúsculas com gírias rápidas para mostrar proximidade.",
              "Indicar um assunto explícito do que se trata, usar saudação cordial, manter coerência gramatical e assinar no final.",
              "Enviar um link simples sem qualquer mensagem em anexo."
            ],
            correctAnswer: 1,
            explanation: "Um assunto claro e uma estrutura de e-mail cuidada facilitam o trabalho de leitura assíncrona com respeito e profissionalismo mútuo."
          }
        ]
      }
    ]
  },
  {
    id: "l4_programacao",
    domainId: 4,
    title: "Programação de Aplicações Móveis",
    shortDescription: "Compreende a lógica de programação por blocos, eventos, variáveis e sensores usados em apps do quotidiano.",
    emoji: "⚡",
    content: [
      {
        sectionTitle: "1. Programação Baseada em Eventos",
        paragraphs: [
          "As aplicações para dispositivos móveis são baseadas em eventos. Ao contrário de uma receita linear, a app fica 'à escuta' de interações do utilizador no ecrã tátil ou de sinais físicos recebidos pelos sensores do telemóvel.",
          "Exemplos de eventos:",
          "• Quando o utilizador clica no Botão1",
          "• Quando o sensor acelerómetro do telemóvel for abanado",
          "• Quando a localização GPS assinalar uma nova zona física"
        ]
      },
      {
        sectionTitle: "2. Variáveis, Condições e Ciclos",
        paragraphs: [
          "Para estruturar códigos de aplicações computacionais robustos, aplicamos conceitos transversais de algoritmia:",
          "• Variáveis: Caixas virtuais na memória para guardar dados temporários (ex: pontos obtidos num jogo, nome do utilizador).",
          "• Estruturas Condicionais (Se... Então): Tomadas de decisão lógicas (ex: SE a palavra-passe introduzida for correta, ENTÃO abre o ecrã inicial; CASO CONTRÁRIO mostra erro).",
          "• Ciclos de Repetição (Repetir... Para): Repetir instruções para evitar escrever o mesmo código várias vezes (ex: atualizar 10 itens de dados duma tabela)."
        ],
        conceptChecks: [
          {
            question: "Na lógica de programação, qual é o papel de uma estrutura 'Se ... Então / Caso Contrário' (If/Else)?",
            options: [
              "Guardar permanentemente o nome e a fotografia de perfil do utilizador na nuvem.",
              "Avaliar uma expressão lógica e correr instruções diferentes dependendo se for Verdadeira ou Falsa.",
              "Terminar imediatamente a aplicação de forma forçada."
            ],
            correctAnswer: 1,
            explanation: "Trata-se de uma estrutura condicional que ramifica o fluxo lógico do software com base num teste, permitindo tomar decisões lógicas estruturadas."
          }
        ]
      }
    ]
  }
];
