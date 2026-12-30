// Todo o conteúdo do portfólio fica aqui. Para atualizar textos, projetos ou
// experiências, edite só este arquivo.

export const perfil = {
  nome: 'Gleyson Atanazio',
  // 10/12/2026: troquei Engenharia da Computação por Engenharia de Software; o título destaca o curso.
  titulo: 'Desenvolvedor Full Stack Júnior · Estudante de Engenharia de Software',
  // 09/12/2026: busco só vagas 100% remotas, por isso o topo diz apenas "remoto".
  // Texto do topo: país e modo de trabalho.
  local: 'Brasil · 100% remoto',
  // Frase de destaque do topo: diz logo ao recrutador que vaga eu busco e em que formato.
  busca: 'Busco vaga CLT ou estágio em suporte, implantação ou desenvolvimento júnior.',
  resumo:
    'Há mais de 14 anos ajudo pessoas e empresas a usar tecnologia no dia a dia. Agora também construo os sistemas, enquanto curso Engenharia de Software.',
  email: 'gleysonasilva@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gleysonatanazio/',
  github: 'https://github.com/atnzpe',
  instagram: 'https://www.instagram.com/3droneassu/',
  curriculo: 'curriculo-gleyson-atanazio.pdf',
  // Coloque a foto em public/ (ex.: 'foto-gleyson.jpg'). Vazio = sem foto.
  foto: 'foto-gleyson.jpg',
}

// Repositórios públicos que desde 30/12/2026 ficam na organização da 3DroneAssú, e não mais na minha conta.
const repositoriosDaEmpresa = ['app-receitas', 'dose-certa', 'gestor-delivery', 'smart-manager-pro', 'ocb']

// Monta o endereço de um repositório no GitHub.
// Argumento: nome = nome do repositório (ex.: 'dose-certa').
// Devolve: o endereço completo, na organização da empresa ou, se o nome não estiver na lista acima, na minha conta.
export function enderecoRepo(nome: string) {
  return repositoriosDaEmpresa.includes(nome) ? `https://github.com/3droneassu/${nome}` : `${perfil.github}/${nome}`
}

// Números em destaque logo abaixo do topo. Cada um tem o valor e uma explicação curta.
// Todos vêm da experiência e do histórico da faculdade; atualize aqui quando mudarem.
export const numeros = [
  { valor: '14+ anos', texto: 'em suporte e implantação de sistemas' },
  // PDV = ponto de venda, o caixa da loja.
  { valor: '4.500+', texto: 'caixas de loja (PDVs) implantados e atendidos no Grupo Boticário, em equipe' },
  { valor: '23 de 49', texto: 'disciplinas concluídas em Engenharia de Software' },
]

// Quadro "Minha situação hoje": respostas diretas ao que um recrutador quer saber.
// Só entra o que é verdade agora; revise quando a situação mudar.
export const situacao = [
  {
    titulo: 'Onde estou',
    texto: 'Encerrei meu último trabalho em novembro de 2026. Hoje curso Engenharia de Software e Eletricista Industrial, cuido dos meus projetos e busco uma nova vaga.',
  },
  {
    titulo: 'O que já entrego',
    texto: 'Suporte, implantação, migração de dados e treinamento de equipes. Nos projetos: entender a necessidade, definir requisitos e testar.',
  },
  {
    titulo: 'O que estou desenvolvendo',
    texto: 'Programo com apoio de IA, reviso e testo o que vai para o ar. Estou estudando para escrever cada vez mais código por conta própria.',
  },
]

// Resumo do "Sobre": dois parágrafos curtos, sem termo técnico, para qualquer pessoa entender.
export const sobreCurto = [
  'Passei a carreira ao lado de quem usa o sistema: atendi restaurantes, implantei sistemas em lojas de franquia e treinei equipes. Aprendi a ouvir primeiro, explicar com calma e só dar por pronto depois de testar.',
  'Hoje levo esse olhar para o desenvolvimento de software. Crio sistemas para academias, oficinas e pequenos negócios, e conto com clareza o que já funciona e o que ainda está em construção.',
]

// Texto do "Sobre" completo: na página fica dentro de "Ler a história completa"; também vai para o llms-full.txt.
export const sobre = [
  'Tenho mais de 14 anos em suporte B2B, infraestrutura e implantação de sistemas: suporte ao NCR Colibri, onboarding em food service e, no Grupo Boticário, implantação e sustentação de mais de 4.500 PDVs em franquias, incluindo migrações de dados de sistemas legados.',
  // Experiência de out a nov/2026 (saída em 30/11/2026): o olhar de implantação aplicado ao estoque.
  'De outubro a novembro de 2026 fui Auxiliar de Estoque na Gaúcho Parafusos: organizei o estoque central e o setor de recebimento de mercadorias, fiz o diagnóstico e o plano do inventário e treinei a equipe para contar o estoque pelo celular. Hoje me dedico aos estudos e aos projetos e busco uma vaga CLT ou de estágio em suporte, implantação ou desenvolvimento júnior.',
  'Sou técnico em Desenvolvimento de Sistemas e estou cursando Engenharia de Software (migrei de Engenharia da Computação em dez. 2026, com 23 das 49 disciplinas já concluídas; previsão de conclusão: 2028). Levo para os projetos o que estudo no curso: levantamento de requisitos, modelagem de dados, arquitetura, testes e processos ágeis. Aprendo construindo: cada projeto deste portfólio começou do zero e me obrigou a estudar o que eu ainda não sabia.',
  'Desenvolvo em pair programming com IA (Claude Code e Gemini). Meu papel: criar a ideia, entender a necessidade do usuário, definir os requisitos, revisar e testar o resultado. A IA acelera a escrita do código; a responsabilidade pelo que vai para o ar é minha.',
  // 15/11/2026: o time passou a trabalhar em Scrum, com uma PO e QA que testa cada entrega antes do cliente.
  'Trabalho em Scrum: backlog nas issues do GitHub, um painel por projeto com os testes de cada pessoa, Definição de Pronto e uma página de andamento verdadeira para cada cliente. Uma PO e QA testa cada entrega antes de ela chegar ao cliente.',
  // 30/12/2026: a 3DroneAssú tem público definido, mas ainda não tem cliente pagante; o texto diz isso.
  'Estou preparando a 3DroneAssú, minha empresa de tecnologia para pequenas lojas, que começa por implantação e suporte de sistemas à distância. O site está em construção. Fora do software, sou iniciante no universo maker: estudo impressão 3D pela Bambu Academy, modelagem no Fusion 360 e drones.',
]

export type Produto = {
  nome: string
  // Frase curta e sem termo técnico, para quem não é da área. Vai para o projetos.json.
  frase: string
  emoji: string
  resumo: string
  destaques: string[]
  stack: string[]
  status: string
}

export const produtos: Produto[] = [
  {
    nome: 'Dojo Manager',
    frase: 'Ajuda academias, federações e confederações de artes marciais a cuidar de alunos, turmas, mensalidades e campeonatos em um só lugar.',
    emoji: '🥋',
    resumo:
      'SaaS para academias, federações e confederações de artes marciais. Cada instituição só enxerga os próprios dados, com o isolamento feito no próprio banco.',
    destaques: [
      'Hierarquia Confederação → Federação → Academia → Aluno com Row Level Security',
      'Chamada por PIN em tempo real e turmas do dia',
      'Painel de inadimplência com cobrança por WhatsApp',
      'Cursos com controle de vagas e lista de inscritos',
      'Campeonatos com trava de adimplência e motor de regras de placar',
      // Situação de 03/11/2026: placar, telão e súmula construídos, em teste com pessoas.
      'Placar ao vivo com telão público, apito, julgamento por vários árbitros e súmula gravada',
      'Exames de faixa, ranking, certificados e videoteca',
    ],
    stack: ['React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind', 'Vitest', 'Vercel'],
    // Em 03/11/2026 as entregas novas esperam o teste com pessoas antes do primeiro piloto.
    status: 'Em desenvolvimento · em teste com pessoas antes do primeiro piloto',
  },
  {
    nome: 'SoFi OS',
    frase: 'Ajuda pequenos negócios a organizar a agenda, os serviços e o estoque em um só lugar.',
    emoji: '💇🏿',
    // Resumo de 03/11/2026: o produto passou a cobrir delivery, estoque e agendamento, sem citar clientes pelo nome.
    resumo:
      'Plataforma para vários pequenos negócios ao mesmo tempo, cada um isolado no banco: agendamento de serviços, estoque com catálogo público e, em seguida, o acompanhamento de pedidos de delivery.',
    destaques: [
      'Vários estabelecimentos, cada um com marca, horários e PIX próprios',
      'Serviços com ficha técnica e custo de insumos',
      'Equipe com habilidades e dias de trabalho',
      'Estoque com código de barras',
      'Painel KDS em quadro kanban',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'Bun'],
    // Em 03/11/2026 há um ambiente de teste no ar para uma loja de celulares; o delivery ainda é planejamento.
    status: 'Em desenvolvimento · loja de celulares em teste',
  },
  {
    // 24/12/2026: os projetos de oficina viraram um app único, com nome e modelo de cobrança próprios.
    nome: 'Lagartixa de Fogo',
    frase: 'App para oficinas de carro, moto e elétricos cadastrarem clientes, veículos e peças, mesmo sem internet.',
    emoji: '🦎',
    resumo:
      // 30/12/2026: separa o que já existe do que é plano (OS, agenda e cobrança ainda não existem).
      'App de oficina para carro, moto e veículos elétricos, pensado para o celular e sem internet. Os cadastros e o estoque já funcionam; ordem de serviço, orçamento, agenda e diagnóstico na tela são as próximas fases.',
    destaques: [
      'Cadastros de clientes, veículos, peças, mecânicos e serviços com kit de peças',
      'Entrada de peças em lote com histórico de movimentação',
      'Base de diagnóstico de elétricos com 205 fichas prontas (a tela de consulta ainda será feita)',
      'Funciona sem internet (SQLite no próprio aparelho)',
      '22 telas com visual novo e 144 testes automáticos',
    ],
    stack: ['Python', 'Flet', 'SQLite', 'MVVM'],
    // 30/12/2026: APK de teste rodou num celular (login e cliente); nenhuma oficina testou ainda.
    status: 'Em construção · cadastros prontos no computador; primeiro app Android de teste gerado',
  },
]

export type Instituicao = {
  sigla: string
  nome: string
  // Frase curta e sem termo técnico, para quem não é da área. Vai para o projetos.json.
  frase: string
  trabalho: string
  stack: string[]
  site?: string
}

export const instituicoes: Instituicao[] = [
  {
    sigla: 'CBSA',
    nome: 'Confederação Brasileira de Sambo',
    frase: 'Site oficial da Confederação Brasileira de Sambo, com um painel para a equipe publicar notícias, fotos e eventos.',
    // Situação de 30/12/2026: portal na versão 1.29.1; calendário editável pelo painel desde 24/12.
    trabalho:
      'Portal em produção com SEO, mobile first e acessibilidade (contraste AA, menus pelo teclado, leitor de tela), tradução em vários idiomas e imagens otimizadas (de 13,9 MB para 5,6 MB). Publicado: o novo painel administrativo em Laravel, com login protegido contra tentativas repetidas, usuários, papéis e permissões, federações, notícias com editor de blocos e versões, galeria de fotos com regras da LGPD e calendário em que as federações enviam os seus eventos para aprovação.',
    stack: ['PHP 8', 'Laravel 13', 'MySQL', 'GitHub Actions'],
    site: 'https://www.sambocbsa.com.br/',
  },
  {
    // 09/12/2026: site no ar com domínio próprio; o Gleyson liberou o nome e o link.
    sigla: 'Ragnar Ukraine Course',
    nome: 'Plataforma de cursos de um instrutor de drones táticos',
    frase: 'Site de cursos de drones: o aluno se cadastra, paga por Pix e assiste às aulas. Projeto de apoio, sem cobrança.',
    trabalho:
      // Situação de 28/12/2026 (versão 0.86.0, ver as notas da versão no próprio site).
      // 30/12/2026: é projeto de apoio, sem cobrança; por isso o texto não fala em cliente.
      'Projeto de apoio, sem cobrança, iniciado em out/2026 a partir da maquete do instrutor no Google AI Studio. Hoje está no ar: vitrine de cursos online, presenciais e mistos, cadastro a partir do curso, Pix confirmado pelo PagBank que libera o curso sozinho, videoaulas, painel do instrutor com alunos, financeiro e chat de atendimento, desconto por curso, lista da turma em PDF, botão de Libras, manual de ajuda e notas da versão públicas.',
    stack: ['Laravel 13', 'React', 'TypeScript', 'MySQL'],
    site: 'https://ragnarukrainecourse.com.br/',
  },
  {
    sigla: 'Takimura Fight',
    nome: 'Equipe de lutas',
    frase: 'Página de apresentação da equipe Takimura Fight na internet.',
    // 30/12/2026: a ligação com o Dojo Manager ainda não está no ar; é a próxima fase.
    trabalho: 'Landing page da equipe no ar. Próxima fase: ligar a Área do Aluno ao Dojo Manager.',
    stack: ['React', 'TypeScript', 'Vite'],
    site: 'https://takimurafight.vercel.app/',
  },
  {
    sigla: 'COBRAM',
    nome: 'Confederação Brasileira de Artes Marciais',
    frase: 'Apoio à confederação para manter o site testado, fácil de encontrar e de usar.',
    // 29/12/2026: site na versão 1.5.1, com documentação de SEO, acessibilidade e QA.
    trabalho: 'Desenvolvedor Web da diretoria administrativa: apoio técnico, presença digital e análise de qualidade (QA) do site. Em dez/2026 validei as páginas e documentei versões, SEO, acessibilidade e testes.',
    stack: ['Desenvolvimento web', 'QA'],
    site: 'https://cobram.org/',
  },
  {
    // 30/12/2026: entrou na lista. O site é feito num construtor visual, por isso o trabalho é QA e ajustes, não código.
    sigla: 'MAIC',
    nome: 'Martial Arts International Confederation',
    frase: 'Testes e ajustes no site em inglês da confederação, para funcionar bem no computador e no celular.',
    trabalho: 'Análise de qualidade (QA) e ajustes do site em inglês, feito num construtor visual: títulos das páginas, menu no celular e formulário de contato.',
    stack: ['QA', 'SEO', 'Acessibilidade'],
    site: 'https://internationalconfederation.org/',
  },
]

export type Depoimento = {
  nome: string
  cargo: string
  relacao: string
  texto: string
  // Endereço do perfil no LinkedIn (opcional). Quando vazio, o nome aparece sem link.
  linkedin?: string
  // Foto em public/ (opcional), só com autorização da pessoa. Sem foto, aparecem as iniciais.
  foto?: string
}

// Trechos das recomendações recebidas no LinkedIn (texto original, sem edição).
export const depoimentos: Depoimento[] = [
  {
    nome: 'Carlos Rocha',
    cargo: 'Analista de Implantação · Consultor de Negócios ERP',
    relacao: 'Trabalhou na mesma equipe',
    texto:
      'Sua atuação no Grupo Boticário evidencia sua capacidade de conduzir projetos de implantação de grande escala, incluindo migração de sistemas de automação comercial em milhares de pontos de venda, sempre com foco em eficiência operacional e sucesso do cliente. (...) Recomendo Gleyson com total confiança para posições nas áreas de Desenvolvimento de Software, Implantação de Sistemas, Cloud e Tecnologia da Informação.',
  },
  {
    nome: 'Crismara Sìlva',
    cargo: 'Product Manager · AI Product Builder · ERP e SaaS',
    relacao: 'Trabalhou na mesma equipe',
    texto:
      'Ao trabalhar com o Gleyson pude ver sua constante evolução no time! No início percebemos um cara tranquilo, fazendo seu trabalho mas sempre com excelência, ao longo do tempo vimos projetos lindos serem desenvolvidos para automatizar os processos do time e tornar nossas atividades mais ágeis!',
  },
  {
    nome: 'Arildo Xavier',
    cargo: 'Especialista em Implantação e Suporte de Sistemas ERP Varejo',
    relacao: 'Sênior no mesmo time, no Grupo Boticário',
    texto:
      'Sua proatividade e dedicação impressionam no dia a dia: ele não apenas executa o que é esperado, mas antecipa gargalos e busca constantemente soluções eficientes para garantir o sucesso dos projetos. (...) Com um nível alto de profissionalismo e foco, agrega um valor enorme a qualquer time de implantação e tecnologia.',
  },
  {
    nome: 'Madson Santos',
    cargo: 'Analista de Implantação Sênior · VR Software',
    relacao: 'Trabalhou na mesma equipe',
    texto:
      'Com o tempo, percebe-se como ele sempre apoia o time de forma integral, buscando melhorias e oferecendo soluções criativas para os mais diversos desafios. Sua dedicação ao aprendizado contínuo traz novas ideias e destaca o melhor de suas habilidades.',
  },
  {
    nome: 'Marcel Araujo',
    cargo: 'MBA em Inteligência Artificial e Big Data (USP) · Serviços de Implantação',
    relacao: 'Trabalhou na mesma equipe',
    texto:
      'Trabalhar com Gleyson sempre foi muito gratificante, seu perfil é entusiasmado em procurar meios através da tecnologia para automatizar tarefas e melhorar o trabalho! O seu conhecimento no segmento de varejo é notável!',
  },
  {
    nome: 'Adalberto Santos',
    cargo: 'Especialista em Projetos Hoteleiros e Gastronômicos · Membro Associado FCSI',
    relacao: 'Parceiro de projetos, em empresas diferentes',
    texto:
      'Seu profundo domínio sobre gestão operacional, padronização, fluxos de trabalho, fichas técnicas e treinamento de equipes o torna uma peça-chave em qualquer projeto de estruturação ou reestruturação de unidades de alimentação.',
  },
  {
    nome: 'Carlos Renato de Lima Ferreira',
    cargo: 'Administrador de banco de dados',
    relacao: 'Sênior no mesmo time',
    texto:
      'Trabalhar com um profissional como o Gleyson foi uma experiência enriquecedora, profissional ágil, adaptativo e preparado para qualquer momento ou evento. Um profissional altamente dedicado no que faz e sincero em suas ações e atitudes.',
  },
]

export type Repo = { nome: string; descricao: string; stack: string[] }

export const codigoAberto: Repo[] = [
  { nome: 'placar-eletronico', descricao: 'Placar eletrônico adaptativo para Sambo e outras artes marciais.', stack: ['Python'] },
  { nome: 'krav_maga_analyzer', descricao: 'Compara o vídeo do aluno com o do mestre e dá uma pontuação ao movimento.', stack: ['Python'] },
  { nome: 'quiz_sfpc', descricao: 'Simulado para a certificação Scrum Foundation (SFPC).', stack: ['Python', 'Flet'] },
  { nome: 'app-receitas', descricao: 'App de receitas offline-first em arquitetura MVVM.', stack: ['Python', 'Flet', 'SQLite'] },
  // 30/12/2026: o DojoManager-Comercial virou privado; no lugar entrou o dose-certa, que é público.
  { nome: 'dose-certa', descricao: 'Estoque de bebidas para bares e adegas: conta as doses pelo peso da garrafa.', stack: ['Python', 'Flet'] },
]

// ---------------------------------------------------------------------------
// MAPA DE TODOS OS PROJETOS (situação de 30/12/2026)
// Mostra cada repositório do GitHub em três frases: para que serve, onde estamos
// e para onde vamos. Regra de privacidade (LGPD e combinado com os clientes):
// repositório privado aparece SEM o nome do cliente e SEM link, só com uma
// descrição genérica do tipo de negócio (ex.: "uma loja de celulares").
// ---------------------------------------------------------------------------

// Formato de um projeto do mapa.
// - titulo: nome que aparece na tela (ex.: 'Dojo Manager'). Nos privados de cliente, é genérico.
// - repo: nome do repositório público no GitHub (ex.: 'placar-eletronico'). Vazio = sem link.
// - privado: true quando o código não é público; a tela mostra o selo "privado".
// - serve: para que o projeto serve, em uma frase.
// - agora: onde o projeto está hoje.
// - proximo: o próximo passo planejado (sem prometer data que não depende de nós).
export type ProjetoDoMapa = {
  titulo: string
  repo?: string
  privado: boolean
  serve: string
  agora: string
  proximo: string
}

// Os projetos agrupados por tipo. Cada grupo vira um bloco que abre e fecha na tela.
export const mapaProjetos: { grupo: string; descricao: string; projetos: ProjetoDoMapa[] }[] = [
  {
    grupo: 'Produtos próprios',
    descricao: 'Plataformas que eu crio e mantenho.',
    projetos: [
      {
        titulo: 'Dojo Manager',
        privado: true,
        serve: 'Gestão de academias, federações e confederações de artes marciais: alunos, chamada, financeiro, cursos, campeonatos e placar.',
        agora: '35 entregas construídas, juntas numa versão de integração para o teste com pessoas.',
        proximo: 'Homologação, contas de teste, abertura do código e primeiro piloto com uma equipe de lutas.',
      },
      {
        // Regra de 24/10/2026: as funcionalidades do SoFi só mudam aqui depois do piloto da loja.
        titulo: 'SoFi OS',
        privado: true,
        serve: 'Uma plataforma para vários pequenos negócios ao mesmo tempo, cada um com os seus dados isolados.',
        agora: 'Ambiente de teste de uma loja no ar, esperando o teste com o cliente.',
        proximo: 'Primeiro piloto e, depois, abrir o código.',
      },
      {
        // 24/12/2026: o módulo de oficina e os apps de oficina em Flet viraram um app único.
        titulo: 'Lagartixa de Fogo',
        privado: true,
        serve: 'App de oficina para carro, moto e veículos elétricos, sem internet.',
        agora: 'As 22 telas de cadastro e estoque estão no visual novo e funcionam no computador; no celular, só o login e o cadastro de cliente foram testados.',
        proximo: 'Testar as telas novas no celular; depois, ordem de serviço com PDF e WhatsApp, e piloto com uma oficina.',
      },
      {
        titulo: 'Contador de estoque',
        privado: true,
        serve: 'App de celular para contar estoque lendo o código de barras e exportar no formato que o sistema da loja pede.',
        // 09/12/2026: um inventário real virou a base deste app, junto com a regra do dose-certa.
        agora: 'Só o plano escrito, com o diagnóstico de um inventário real de mais de 31 mil produtos; ainda não tem código.',
        // 09/12/2026: o app nasce junto com o dose-certa (mesma ideia de contar pelo celular).
        proximo: 'Construir o app junto com o dose-certa, usando esse inventário como caso real.',
      },
    ],
  },
  {
    grupo: 'Clientes e instituições',
    descricao: 'Trabalho para organizações reais. Os privados aparecem sem o nome do cliente.',
    projetos: [
      {
        // O repositório da CBSA é da própria confederação; por isso não há link para o meu GitHub.
        titulo: 'CBSA · portal e painel',
        privado: true,
        serve: 'Portal da Confederação Brasileira de Sambo e o novo painel administrativo em Laravel.',
        // 30/12/2026: versão 1.29.1 no ar.
        agora: 'Portal e painel em produção, versão 1.29.1 (30/12/2026).',
        proximo: 'Publicar inscrições em cursos e comunicados oficiais, que já estão prontos e esperam teste.',
      },
      {
        titulo: 'Plataforma de cursos de drones',
        privado: true,
        serve: 'Plataforma de cursos de um instrutor de drones táticos, feita a partir da maquete do instrutor. Projeto de apoio, sem cobrança.',
        // 28/12/2026: versão 0.86.0 publicada em ragnarukrainecourse.com.br.
        agora: 'No ar, versão 0.86 (28/12/2026), com Pix, videoaulas, financeiro e painel do instrutor.',
        proximo: 'Esperar o teste do instrutor nos pedidos já entregues.',
      },
      {
        titulo: 'Landing page de uma equipe de lutas',
        privado: true,
        serve: 'Página de apresentação da equipe.',
        agora: 'No ar.',
        proximo: 'Ligar a Área do Aluno ao Dojo Manager.',
      },
      {
        // 29/12/2026: o comércio com entregas foi encerrado; ficaram quatro clientes.
        titulo: 'Clientes do SoFi OS (repositórios sem código)',
        privado: true,
        serve: 'Guardam só o combinado com cada cliente (escopo, marca e pedidos): uma loja de celulares, um restaurante, uma rede de lojas de bicicleta e um salão de tranças.',
        agora: 'Loja com ambiente de teste no ar; os outros três em levantamento do que precisam.',
        proximo: 'Teste com a loja; depois, a venda no balcão do restaurante e a primeira loja de bicicleta.',
      },
    ],
  },
  {
    grupo: 'Versões anteriores e protótipos',
    descricao: 'Onde aprendi o que hoje está nos produtos.',
    projetos: [
      {
        titulo: 'DojoManager-Comercial',
        // 30/12/2026: o repositório virou privado, por isso saiu o link.
        privado: true,
        serve: 'Primeira versão do Dojo Manager, feita em Google Apps Script, sem custo de servidor.',
        agora: 'Encerrada; substituída pela versão em React + Supabase.',
        proximo: 'Fica como histórico.',
      },
      {
        titulo: 'Dojo Manager em Firebase e versão para uma confederação',
        privado: true,
        serve: 'Segunda e terceira tentativas do Dojo Manager.',
        agora: 'Encerradas; o aprendizado foi para a versão atual.',
        proximo: 'Fica como histórico.',
      },
      {
        titulo: 'placar-eletronico',
        repo: 'placar-eletronico',
        privado: false,
        // Há também uma versão privada (com os sons do árbitro), guardada no GitHub em 15/11/2026.
        serve: 'Placar eletrônico adaptativo para Sambo e outras artes marciais, em Python (há também uma versão privada com os sons do árbitro).',
        agora: 'Pronto; a ideia virou o placar ao vivo do Dojo Manager.',
        proximo: 'Manter como código aberto.',
      },
      {
        titulo: 'smart-manager-pro e gestor-delivery',
        repo: 'gestor-delivery',
        privado: false,
        serve: 'Gestão de salões e de delivery com painel de cozinha, feitos em Google Apps Script.',
        // 30/12/2026: agora ficam na organização da 3DroneAssú; ainda não são oferecidos a clientes.
        agora: 'Versões de estudo, guardadas na organização da 3DroneAssú; ainda não estão prontas para uso real.',
        proximo: 'Refazer com calma, depois dos produtos que já estão em andamento.',
      },
      {
        // 24/12/2026: sem link até a limpeza do repositório antigo (issue #8 do Lagartixa de Fogo).
        titulo: 'Apps de oficina mecânica',
        privado: false,
        serve: 'Clientes, veículos, peças, orçamento e ordem de serviço, em Python + Flet (2024 e 2025).',
        agora: 'Encerrados; o código virou a base do Lagartixa de Fogo.',
        proximo: 'Fica como histórico.',
      },
      {
        titulo: 'App para uma federação de artes marciais',
        privado: true,
        serve: 'App em Python + Flet com materiais de treino e análise de movimento para alunos e instrutores.',
        agora: 'Parado na versão 0.7.',
        proximo: 'As funções entram no Dojo Manager.',
      },
      {
        // 30/12/2026: saiu da lista de estudos porque virou um produto planejado da 3DroneAssú.
        titulo: 'ocb',
        repo: 'ocb',
        privado: false,
        serve: 'Organizador das contas da casa, com orientações simples para cuidar do dinheiro.',
        agora: 'Projeto de estudo que virou ideia de produto; ainda não está pronto para uso real.',
        proximo: 'Definir a primeira versão, depois dos produtos que já estão em andamento.',
      },
      {
        titulo: 'krav_maga_analyzer',
        repo: 'krav_maga_analyzer',
        privado: false,
        serve: 'Compara o vídeo do aluno com o do mestre e dá uma pontuação ao movimento.',
        agora: 'Protótipo em Python.',
        // Decisão de 30/12/2026.
        proximo: 'Entrar no Dojo Manager, depois do primeiro piloto.',
      },
    ],
  },
  {
    // Grupo novo de 15/11/2026: três apps em Python + Flet que viram APK para celular e TV Android.
    grupo: 'Apps Android',
    descricao: 'Apps em Python + Flet que estão virando APK para celular e TV.',
    projetos: [
      {
        titulo: 'quiz_sfpc',
        repo: 'quiz_sfpc',
        privado: false,
        serve: 'Simulado para a certificação Scrum Foundation (SFPC), com perguntas de múltipla escolha e resultado.',
        agora: 'Funciona no computador.',
        proximo: 'Gerar o APK pelo GitHub Actions e testar no celular e na TV.',
      },
      {
        titulo: 'app-receitas',
        repo: 'app-receitas',
        privado: false,
        serve: 'Guia de receitas que funciona sem internet, com login, categorias, favoritos e tema claro e escuro.',
        agora: 'Funciona no computador, em arquitetura MVVM.',
        proximo: 'Corrigir os testes automáticos, gerar o APK e testar no celular.',
      },
      {
        titulo: 'dose-certa',
        repo: 'dose-certa',
        privado: false,
        // 15/11/2026: a regra da balança virou a fonte única; a mesma conta vai para o módulo Contagem do Sofi OS.
        serve: 'Controle de estoque de bebidas para bares e adegas: conta as doses pelo peso da garrafa na balança, registra a venda e mostra um relatório do dia.',
        agora: 'Funciona no computador, sem internet; regra da balança documentada com casos de teste.',
        proximo: 'Tirar o banco de exemplo do repositório, criar a tela da balança e gerar o APK. A mesma regra vira um módulo do SoFi OS.',
      },
    ],
  },
]

// Repositórios de estudo (cursos, bootcamps e exercícios). Ficam só como lista de nomes,
// porque mostram o caminho de aprendizado; não são produtos.
export const estudos = {
  // Nomes dos repositórios públicos de estudo (cada nome vira um link para o GitHub).
  publicos: [
    // quiz_sfpc, app-receitas e dose-certa saíram daqui em 15/11/2026: viraram o grupo "Apps Android".
    'regressao-linear', 'page-teste', 'ia-com-python',
    'processar-imagem-py', 'ape', 'bank_system_python', 'lista_de_compras', 'geracpfpython',
    'ebook-da-cozinha-para-o-codigo', 'friendly-memory', 'PythonExercicios', 'studious-adventure',
    'ursos_e_cobras', 'supreme-adventure', 'blog-dev-frontend', 'blog-dev-backend',
    'Bootcamp-BairesDev---Machine-Learning-Training', 'supreme-octo-train',
  ],
  // Frase sobre os privados de estudo: só a quantidade e o tipo, sem nomes.
  privados:
    'Mais 13 repositórios privados com exercícios de cursos (técnico, lógica de programação, Java, Git) e protótipos pessoais com IA e automação.',
}

export type Experiencia = {
  cargo: string
  empresa: string
  periodo: string
  itens: string[]
}

export const experiencias: Experiencia[] = [
  {
    // Emprego com carteira assinada de out/2026 até a saída em 30/11/2026.
    // O inventário ficou parado de propósito: a ideia é virar um app de contagem junto com o dose-certa.
    cargo: 'Auxiliar de Estoque',
    empresa: 'Gaúcho Parafusos e Ferramentas',
    periodo: 'out/2026 – nov/2026',
    itens: [
      'Organização do estoque central e do setor de recebimento de mercadorias',
      'Projeto de inventário de mais de 31 mil produtos ativos: fiz o diagnóstico e o plano e deixei a contagem com a equipe',
      'Treinamento da equipe no app de consulta de preço usado na contagem do estoque pelo celular',
      'Diagnóstico com dados do ERP (leitura autorizada do banco): saldos negativos, cadastros repetidos e produtos sem grupo, priorizando os itens que mais vendem',
      'Plano de trabalho em 9 etapas semanais, com metas e painel compartilhado com a equipe',
    ],
  },
  {
    cargo: 'Desenvolvedor Full Stack Júnior',
    empresa: 'Projetos próprios, clientes e trabalho voluntário',
    // Data do LinkedIn, que é a fonte da verdade (corrigido em 30/12/2026; antes dizia 2024).
    periodo: 'fev/2026 – atual',
    itens: [
      // 30/12/2026: a empresa ainda não tem cliente pagante; por isso, "em preparação".
      '3DroneAssú, minha empresa de tecnologia para pequenas lojas: em preparação',
      'Criação do Dojo Manager, do SoFi OS e do Lagartixa de Fogo: ideia, requisitos, testes e código em pair programming com IA',
      'Plataforma de cursos em Laravel + React para um instrutor de drones táticos',
      'Portal e novo painel em Laravel para a CBSA; trabalho para Takimura Fight, COBRAM e MAIC',
    ],
  },
  {
    // 24/12/2026: empregador oficial (carteira de trabalho) é a POS Cash, alocado no Grupo Boticário.
    cargo: 'Assistente de Implantação de Software',
    empresa: 'POS Cash, alocado no Grupo Boticário · remoto',
    periodo: 'mai/2022 – mai/2026',
    itens: [
      'Sustentação e implantação em escala: mais de 4.500 PDVs e soluções de back-office em franquias',
      'Condução de migrações de dados de sistemas legados, da validação ao desligamento do sistema antigo',
      'Acompanhamento do rollout das esteiras de implantação junto às equipes técnicas e de atendimento',
    ],
  },
  {
    cargo: 'Consultor de Onboarding · Suporte N2',
    empresa: 'ABS Automação · híbrido',
    periodo: 'jan/2021 – mai/2022',
    itens: [
      'Análise de requisitos para implantação de automação comercial em food service',
      'Capacitação de gestores e equipes, formando multiplicadores nos clientes',
    ],
  },
  {
    cargo: 'Suporte N1 · NCR Colibri',
    empresa: 'ABS Automação',
    periodo: 'fev/2012 – mai/2022',
    itens: ['Suporte técnico ao NCR Colibri, plataforma de automação para bares e restaurantes'],
  },
  {
    cargo: 'Montagem e manutenção de computadores',
    empresa: 'Autônomo',
    periodo: '2007 – 2022',
    itens: ['Manutenção de computadores e impressoras, redes domésticas e instalação de Windows e Linux'],
  },
  {
    cargo: 'Logística e almoxarifado',
    empresa: 'Casa Pronta Móveis, Prazeres Celulares, Fujioka, Di Santinni e outras',
    periodo: '2006 – 2012',
    itens: ['Controle de estoque, recebimento e conferência, e capacitação de equipes de venda'],
  },
]

export const formacao = [
  // Dez/2026: trocou Engenharia da Computação por Engenharia de Software; o histórico de 26/12/2026 mostra 23 de 49 disciplinas concluídas. 2028 é previsão minha, não data da faculdade.
  { curso: 'Engenharia de Software', instituicao: 'UniAmérica Descomplica (EAD)', status: 'em andamento · 23 de 49 disciplinas concluídas · previsão: 2028' },
  { curso: 'Técnico em Desenvolvimento de Sistemas', instituicao: 'ETE Jurandir Bezerra Lins', status: '2021 – 2022' },
  { curso: 'Aceleração de Carreira em Design Orientado a Dados', instituicao: 'CESAR School', status: '2025' },
  // Cursos de qualificação: nome, instituição e período.
  { curso: 'Eletricista Industrial (FIC), com Petrobras e FAIFSul', instituicao: 'Instituto Federal', status: '2026 – 2027 · em andamento' },
  { curso: 'Metrologia Dimensional', instituicao: 'IFOPI', status: '2026' },
]

// Estudos, em dois momentos (30/12/2026). Cada item tem:
// - fase: 'Agora' (já comecei) ou 'Depois' (já me inscrevi e ainda vai começar);
// - nome: o curso ou a trilha (ex.: 'Claude Code 101');
// - onde: quem oferece (ex.: 'Claude Academy');
// - situacao: a verdade sobre o andamento. Só vira certificação quando for concluído.
// A faculdade e o curso de Eletricista aparecem só na formação, para não repetir.
// Datas e horários de estudo ficam fora daqui de propósito (privacidade).
export const estudosAtuais: { fase: 'Agora' | 'Depois'; nome: string; onde: string; situacao: string }[] = [
  { fase: 'Agora', nome: 'Claude Code 101', onde: 'Claude Academy', situacao: '3 de 12 aulas' },
  { fase: 'Agora', nome: 'Git e GitHub', onde: 'guia do roadmap.sh', situacao: 'praticando nos projetos' },
  { fase: 'Depois', nome: 'Certificado de IA do Google', onde: 'Coursera, pelo CIEE', situacao: 'começa em jan/2027' },
  { fase: 'Depois', nome: 'Fundamentos do Python 1 e 2', onde: 'Cisco', situacao: 'inscrito' },
  { fase: 'Depois', nome: 'Ciência de Dados com Python', onde: 'Cisco', situacao: 'inscrito' },
]

export const certificacoes = [
  { nome: 'Scrum Foundation Professional Certificate (SFPC)', emissor: 'CertiProf · 2022' },
  { nome: 'Developing Generative AI Solutions', emissor: 'AWS · 2026' },
  { nome: 'Essentials of Prompt Engineering', emissor: 'AWS · 2026' },
  { nome: 'Developing Machine Learning Solutions', emissor: 'AWS · 2026' },
  { nome: 'Responsible AI Practices', emissor: 'AWS · 2025' },
  { nome: 'Fundamentals of Machine Learning and AI', emissor: 'AWS · 2025' },
  { nome: 'Introduction to Generative AI', emissor: 'AWS · 2025' },
  { nome: 'Exploring AI Use Cases and Applications', emissor: 'AWS · 2025' },
  { nome: 'Introduction to AI', emissor: 'Coursera · 2025' },
  { nome: 'Python para IA: do zero ao primeiro chatbot', emissor: 'Asimov Academy · 2025' },
  { nome: 'Python Developer', emissor: 'Sololearn · 2025' },
  { nome: 'Agilidade: Soluções de Techdesign', emissor: 'CESAR School · 2025' },
]

// Ferramentas agrupadas pelo que fazem, para quem não é da área também entender.
// "Ainda aprofundando" mostra com sinceridade o que já uso, mas ainda não domino.
export const stack: { grupo: string; descricao: string; itens: string[] }[] = [
  {
    grupo: 'Telas e sites',
    descricao: 'O que a pessoa vê e usa.',
    itens: ['React', 'TypeScript', 'Tailwind CSS', 'Flet'],
  },
  {
    grupo: 'Sistemas e dados',
    descricao: 'O que funciona por trás da tela.',
    itens: ['PHP', 'Laravel', 'Python', 'MySQL', 'PostgreSQL', 'Supabase', 'Google Apps Script'],
  },
  {
    grupo: 'Publicação e apoio de IA',
    descricao: 'Como guardo, publico e acelero o trabalho.',
    itens: ['Git', 'GitHub Actions', 'Vercel', 'Claude Code', 'Gemini'],
  },
  {
    grupo: 'Ainda aprofundando',
    descricao: 'Já uso, mas ainda estou aprendendo.',
    itens: ['Testes automáticos (Pest e Vitest)', 'Acessibilidade (WCAG)', 'SEO'],
  },
]
