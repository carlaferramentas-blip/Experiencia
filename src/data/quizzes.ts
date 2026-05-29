/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quiz } from '../types';

export const QUIZZES: Quiz[] = [
  {
    id: "q_seguranca",
    domainId: 1,
    title: "Segurança, Responsabilidade e Respeito",
    description: "Avalia os teus conhecimentos em privacidade, permissões do telemóvel, copyright e tecnologias do futuro.",
    emoji: "🛡️",
    questions: [
      {
        id: "q1_1",
        question: "Estás ligado a uma rede Wi-Fi pública aberta num café. Que ação deves evitar fazer?",
        options: [
          "Ver vídeos de gatinhos no YouTube.",
          "Fazer compras online, inserindo dados bancários ou do cartão de crédito.",
          "Verificar o horário dos transportes públicos locais."
        ],
        correctIndex: 1,
        explanation: "Redes públicas abertas não têm encriptação nativa robusta. Um atacante ligado à mesma rede pode intercetar os teus dados de pagamento e roubar as tuas credenciais."
      },
      {
        id: "q1_2",
        question: "Uma aplicação simples de 'Lanterna' que instalaste pede acesso à tua lista de Contactos e à tua Localização GPS. Como deves agir?",
        options: [
          "Permitir tudo, caso contrário a lanterna pode não brilhar com a mesma intensidade.",
          "Rejeitar de imediato as permissões e ponderar desinstalar a app, pois não há uma justificação funcional para o pedido destes dados pessoais.",
          "Permitir apenas enquanto uso, pois ajuda a orientar o raio de luz a norte."
        ],
        correctIndex: 1,
        explanation: "As permissões devem ser adequadas à função da app. Uma lanterna só precisa do hardware da câmara (led flash). Pedir contactos e localização indica espionagem de dados (spyware)."
      },
      {
        id: "q1_3",
        question: "Ao partilhares uma fotografia tua online contendo dados de georreferenciação ativos, o que pode acontecer?",
        options: [
          "A foto obtém maior qualidade visual instantaneamente no ecrã.",
          "Qualquer utilizador pode decodificar os metadados da foto e descobrir as coordenadas geográficas exatas onde estavas.",
          "A imagem é guardada de forma automática com direitos de autor Creative Commons BY-ND."
        ],
        correctIndex: 1,
        explanation: "A georreferenciação insere metadados num ficheiro JPG (EXIF). Qualquer pessoa pode descarregar a imagem e usar ferramentas simples para ver no mapa onde vivias ou frequentavas."
      },
      {
        id: "q1_4",
        question: "O que representa a sigla 'NC' numa licença de conteúdos Creative Commons (ex: CC BY-NC-SA)?",
        options: [
          "Novos Criadores: A obra apenas pode ser trabalhada em projetos amadores de estudantes.",
          "Não Comercial: Podes usar, partilhar e adaptar a obra, mas nunca a podes revender ou usá-la para fins que visem lucro financeiro.",
          "Não Copiar: A obra está protegida e impede qualquer cópia analógica ou física."
        ],
        correctIndex: 1,
        explanation: "NC significa 'Non-Commercial' (Não Comercial). Permite o livre uso gratuito em moldes pessoais ou educativos, mas bloca o uso em negócios comerciais lucrativos."
      },
      {
        id: "q1_5",
        question: "A Realidade Aumentada (RA) diferencia-se da Realidade Virtual (RV) porque:",
        options: [
          "A RA exige um capacete opaco que bloqueia totalmente a visão do utilizador em relação ao espaço real envolvente.",
          "A RA sobrepõe elementos informativos digitais (como holografias, setas, modelos 3D) em cima do mundo real envolvente.",
          "A RA desativa todas as câmaras traseiras do smartphone."
        ],
        correctIndex: 1,
        explanation: "A RA funde o virtual com o real de forma integrada. Podes usar a câmara do telemóvel ou óculos transparentes específicos para ver elementos virtuais a interagir com as paredes do teu quarto real."
      }
    ]
  },
  {
    id: "q_pesquisa",
    domainId: 2,
    title: "Investigar e Pesquisar na Internet",
    description: "Será que consegues filtrar dados inúteis, usar operadores Google avançados e desmascarar Fake News?",
    emoji: "🔍",
    questions: [
      {
        id: "q2_1",
        question: "Queres procurar exatamente o termo 'inteligência artificial na medicina' no motor de busca, evitando sinónimos desordenados. Como escreves?",
        options: [
          "inteligência artificial + medicina",
          "\"inteligência artificial na medicina\"",
          "procurar[inteligência artificial na medicina]"
        ],
        correctIndex: 1,
        explanation: "O uso de aspas (\" \") instrui os algoritmos do motor de busca a encontrarem apenas as páginas que contêm exatamente a frase escrita naqueles termos precisos e ordem sequencial."
      },
      {
        id: "q2_2",
        question: "O operador do Google 'site:gov.pt' serve para quê?",
        options: [
          "Indicar ao browser para registar um novo site pessoal do governo.",
          "Limitar todos os resultados de pesquisa apenas a páginas alojadas sob o domínio governamental português '.gov.pt'.",
          "Testar a velocidade de ligação a servidores públicos de Lisboa."
        ],
        correctIndex: 1,
        explanation: "O operador 'site:' seguido duma extensão ou domínio limita toda a listagem de resultados a esse endereço de domínio de topo selecionado (ex: gov.pt ou uva.pt)."
      },
      {
        id: "q2_3",
        question: "Encontras uma notícia online bombástica afirmando que cientistas descobriram um dinossauro vivo numa ilha dos Açores. O título usa exclamações e o site é 'noticias-da-hora-bomba.com'. O que deves fazer antes de partilhar?",
        options: [
          "Partilhar com todos os amigos rapidamente de forma síncrona para que fiquem a saber em primeira mão.",
          "Validar a autoria científica, verificar o cruzamento de fontes verificando se jornais de referência ou laboratórios confirmam, e suspeitar do nome do domínio.",
          "Assume que é verdadeiro porque tem uma foto que parece antiga de um dinossauro numa selva."
        ],
        correctIndex: 1,
        explanation: "Títulos sensacionalistas com nomes de domínios estranhos e ausência de citações em fontes científicas oficiais ou jornais reputados são sinais óbvios de Fake News deliberadas ou sátira."
      },
      {
        id: "q2_4",
        question: "Na escrita de trabalhos escolares, o ato de copiar parágrafos inteiros de sites sem referenciar os autores ou usar aspas chama-se:",
        options: [
          "Netiqueta de compilação rápida.",
          "Plágio (violação grave de ética e direitos de autor).",
          "Partilha de Código Aberto."
        ],
        correctIndex: 1,
        explanation: "O plágio consiste em apresentar o trabalho intelectual de outra pessoa como se fosse teu. É antiético e ilegal. Deves reescrever por palavras tuas e referenciar sempre a fonte bibliográfica bibliográfica original."
      }
    ]
  },
  {
    id: "q_colaborar",
    domainId: 3,
    title: "Colaborar e Comunicar em Rede",
    description: "Comunicação formal e informal, comportamento em fóruns digitais e o conceito de Netiqueta nas TIC.",
    emoji: "🤝",
    questions: [
      {
        id: "q3_1",
        question: "Um e-mail enviado ao Diretor de Turma a solicitar uma justificação de falta exige que tipo de comunicação?",
        options: [
          "Informal com abreviações de chat (ex: 'oi ssor, kero justifikar a falta ok? lol').",
          "Formal, estruturada com um assunto objetivo, linguagem explícita e saudações profissionais corretas e assinatura no final.",
          "Imagens e memes divertidos para tornar o assunto leve."
        ],
        correctIndex: 1,
        explanation: "Emails institucionais exigem rigor gramatical, clareza no assunto e saudações formais para garantir que a comunicação assíncrona seja tratada com o devido respeito administrativo."
      },
      {
        id: "q3_2",
        question: "Na Internet, o que significa quando alguém comenta uma mensagem inteiramente escrita em LETRAS MAIÚSCULAS?",
        options: [
          "Que a pessoa está a usar um computador com o ecrã mais brilhante do mercado.",
          "Equivale a gritar na cara duma pessoa, sendo considerado falta de educação e violação da Netiqueta.",
          "Mostra extremo orgulho académico e validação científica inovadora."
        ],
        correctIndex: 1,
        explanation: "A escrita em caixas altas (letra maiúscula) é entendida em todo o mundo digital como um grito verbal agressivo. Deves usar maiúsculas apenas para regras gramaticais comuns de início de frase."
      },
      {
        id: "q3_3",
        question: "Qual das seguintes aplicações favorece um modelo híbrido de comunicação síncrona e assíncrona no contexto escolar?",
        options: [
          "Apenas o calculadora básica offline do telemóvel.",
          "Plataformas de equipa escolares (ex: Microsoft Teams, Google Classroom, Discord) onde existem canais de escrita assíncronos e reuniões de vídeo síncronas.",
          "Leitor de audiolivros estáticos descarregados."
        ],
        correctIndex: 1,
        explanation: "Ferramentas colaborativas modernas permitem tanto enviar mensagens que ficam guardadas para leitura posterior (assíncrona) como iniciar videochamadas e partilhar ecrãs em direto (síncrona)."
      }
    ]
  },
  {
    id: "q_criar_inovar",
    domainId: 4,
    title: "Criar, Inovar e Programação",
    description: "Lógica de programação de aplicações móveis, pensamento computacional e Internet das Coisas (IoT).",
    emoji: "💡",
    questions: [
      {
        id: "q4_1",
        question: "Ao desenhar uma app móvel por blocos, que tipo de elemento de programação representa 'Quando o BotãoMúsica for clicado'?",
        options: [
          "Uma Variável de Texto estática na memória.",
          "Um Evento (ações que despoletam uma resposta do programa).",
          "Um Ciclo infinito que consome bateria."
        ],
        correctIndex: 1,
        explanation: "Programas em dispositivos móveis correm sob eventos. Quando ocorre um clique, o sistema operativo deteta a ação e corre imediatamente as instruções em bloco associadas a esse evento."
      },
      {
        id: "q4_2",
        question: "Se quiseres guardar os pontos num jogo de telemóvel para ir aumentando de 1 em 1, deves criar:",
        options: [
          "Uma Variável numérica criada e gerida na memória do programa.",
          "Um sensor acelerómetro de movimento real.",
          "Uma licença Creative Commons BY-ND."
        ],
        correctIndex: 0,
        explanation: "As variáveis servem para guardar informações que podem mudar durante a execução do programa, como pontuações, nomes ou estados de sensores."
      },
      {
        id: "q4_3",
        question: "No contexto da Internet das Coisas (IoT), qual é a utilidade prática de um sensor e atuador?",
        options: [
          "Os sensores enviam o software para a Play Store; os atuadores recebem apenas os lucros financeiros das apps.",
          "Os sensores recolhem dados físicos do ambiente exterior (temperatura, luz); os atuadores realizam uma ação física correspondente (como abrir uma janela ou acender um LED).",
          "São ferramentas de desenho estético digitais para alterar imagens no Photoshop."
        ],
        correctIndex: 1,
        explanation: "A de IoT depende de detetar o mundo exterior (Sensores) e interagir de seguida com ele através de mecânicas ou eletrónica (Atuadores), tudo conectado em rede à nuvem computacional."
      }
    ]
  }
];
