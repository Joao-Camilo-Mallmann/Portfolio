// Traduções em Português (Brasil) - Dev
import profile from '@/data/profile.generated.json'

const syncedDevProfile = profile.devProfile['pt-BR']

export default {
  // Dev Page
  dev: {
    ariaLabel: 'Portfólio de Desenvolvimento',
    seoTitle: 'João Camilo Mallmann | Desenvolvedor Frontend & Full Stack (Vue.js, React)',
    seoDescription:
      'Portfólio de desenvolvimento de João Camilo Mallmann. Desenvolvedor Frontend e Full Stack especializado em Vue.js, React e TypeScript. Arquiteturas escaláveis e performance.',
    seoKeywords:
      'João Camilo Mallmann, full stack developer, frontend specialist, Vue.js, React, TypeScript, arquitetura de software, performance web',
    ogTitle: 'João Camilo Mallmann | Desenvolvedor Frontend & Full Stack',
    ogDescription:
      'Desenvolvedor Frontend e Full Stack especialista em Vue.js, React e TypeScript. Arquiteturas escaláveis e alta performance.',
    twitterTitle: 'João Camilo Mallmann | Desenvolvedor Frontend & Full Stack',
    twitterDescription:
      'Desenvolvedor Frontend & Full Stack | Especialista Vue.js & React. Foco em arquitetura e performance.',
    funText: '🎉 Parabéns! Você sobreviveu ao meu portfólio sem crashar!',
    funAchievement: 'Achievement Unlocked:',
    funBadge: '"Visitante Corajoso" 😎',
    funPS: 'PS: Se encontrou algum bug, foi feature não documentada 🐛✨',
    funKonamiHint:
      '🎮 E se você usasse o Konami Code em qualquer lugar do site... seria legal ter um easter egg, né? 🤫',
    heroGreeting: 'Olá, eu sou',
    heroName: profile.identity.shortName,
    ctaProjects: 'Ver Projetos',
    ctaGithub: 'GitHub',
  },

  // Dev Profile Card
  devProfile: {
    role: syncedDevProfile.role,
    description: syncedDevProfile.description,
    summary: syncedDevProfile.summary,
    whatMotivates: 'O que me motiva',
    cleanCode: 'Clean Code & Arquitetura',
    uxDesign: 'UX/UI Design',
    teamwork: 'Colaboração em Equipe',
    innovation: 'Inovação & Aprendizado',
    softSkills: 'Soft Skills',
    softSkillArchitecture: 'Arquitetura de Software',
    softSkillProblemSolving: 'Resolução de Problemas',
    softSkillTeamwork: 'Trabalho em Equipe',
    softSkillAdaptability: 'Adaptabilidade',
    softSkillAgile: 'Metodologias Ágeis',
    softSkillCommunication: 'Comunicação Clara',
    softSkillCriticalThinking: 'Pensamento Crítico',
    softSkillLearning: 'Aprendizado Contínuo',
    experienceTitle: 'Experiência & Formação',
    currentlyStudying: 'Atualmente cursando',
    engineeringDegree: 'Engenharia de Software',
    graduatedAs: 'em universidade e formado como',
    technicianDegree: 'Técnico em Automação Industrial',
    technicianPeriod: 'por instituto federal (2019-2023).',
    professionalExperience: 'Experiência Profissional',
    jobTitle: syncedDevProfile.jobTitle,
    jobCompany: syncedDevProfile.jobCompany,
    jobPeriod: syncedDevProfile.jobPeriod,
    additionalTraining: 'Formação Complementar',
  },

  // Dev Certifications
  devCerts: {
    title: 'Certificações',
    verify: 'Verificar credencial',
    aluraTitle: 'Cursos da Alura em destaque',
    seeAll: 'Ver todas no LinkedIn',
  },

  // Dev Projects
  devProjects: {
    mainTitle: 'Principais Projetos',
    subtitle: 'Alguns dos meus trabalhos mais relevantes',
    private: 'Projeto privado',
    stack: 'Tecnologias usadas',
    visitSite: 'Ver site',
    viewSite: 'Ver site',
    watchTrailer: 'Ver trailer',
    readPost: 'Ver no LinkedIn',
    code: 'Ver código',
    project1Title: 'Vimasi Vedações 🔧',
    project1Alt: 'Screenshot do site Vimasi Vedações',
    project1Desc:
      'Site institucional de alta performance com Nuxt. Implementação de estratégias avançadas de SEO Técnico e SSG (Static Site Generation), resultando em Core Web Vitals otimizados e alta taxa de conversão.',
    project2Title: 'Travel Mate - Agência de Turismo',
    project2Alt: 'Screenshot do Travel Mate',
    project2Desc:
      'Solução Full Stack escalável com arquitetura monolítica modular em Node.js. API RESTful documentada, integração com banco de dados SQLite otimizado e pipeline de deploy automatizado na Railway.',
    project3Title: 'Sistema de Mobilidade Urbana',
    project3Alt: 'Screenshot do SMU',
    project3Desc:
      'Painel ao vivo de missão crítica para monitoramento de frotas e agentes via WebSockets (Pusher). Mapa operacional otimizado para alto volume de pontos com Google Maps, clustering e heatmaps com Deck.gl em Vue 3, TypeScript, Vuetify e Pinia.',
    project4Title: 'Portfolio Pessoal (Esse Site)',
    project4Alt: 'Ícone do portfólio pessoal',
    project4Desc:
      'Vitrine tecnológica desenvolvida com foco em DX e performance. Utiliza Vue 3 Composition API, Tailwind v4 e automação de CI/CD. Implementação de práticas de acessibilidade (a11y) e SEO semântico.',
    project5Title: 'Dashboard de Monitoramento Industrial ',
    project5Alt: 'Ícone do Dashboard Industrial',
    project5Desc:
      'Solução full stack para monitoramento em tempo real de máquina industrial com simulação assíncrona, painéis React e API REST NodeJS robusta. Inclui SQLite embutido e Tailwind CSS v4.',
    project6Title: 'Better Rich Presence 🎮',
    project6Alt: 'Screenshot do Better Rich Presence',
    project6Desc:
      'Aplicação desktop leve desenvolvida em Rust e Tauri com integração direta com Discord RPC/IPC para automação de status. Interface em React e TypeScript para detecção automática, personalização e pré-visualização em tempo real.',
    project7Title: 'Vimasi Painel — Catálogo & Estoque 📦',
    project7Alt: 'Screenshot do Painel Vimasi',
    project7Desc:
      'SPA em React, TypeScript, Vite e Tailwind CSS v4 com motor de busca inteligente para catálogo de +1.500 itens. Automação em Python para extração de catálogos em PDF e persistência no Supabase (PostgreSQL, RLS).',
    moreProjectsHint: 'Projetos menores, experimentos e o código de tudo que é público.',
    moreProjectsCta: 'Ver mais projetos no GitHub',
  },

  // Dev Stack
  devStack: {
    title: 'Stack Tecnológico',
    subtitle: 'Principais tecnologias que utilizo no desenvolvimento',
    categories: {
      core: 'Core & Linguagens',
      frontend: 'Ecossistema Frontend',
      design: 'UI & Design Systems',
      backend: 'Runtime & Backend',
      devops: 'DevOps & Cloud',
      databases: 'Bancos de Dados',
      testing: 'Testes & Qualidade',
      aiTools: 'AI & Ferramentas',
    },
    explanations: {
      frontend: 'É a parte que você vê e toca: telas, botões, menus e animações.',
      backend:
        'É a parte que trabalha escondida: recebe cada pedido da tela, aplica as regras e devolve a resposta.',
      databases: 'É a memória do sistema: guarda clientes, produtos e pedidos para nada se perder.',
      testing: 'São programas que usam o sistema antes de você, para achar os erros primeiro.',
      design: 'São peças visuais que combinam entre si, para todas as telas terem a mesma cara.',
      devops: 'É o caminho automático que leva o código do meu computador até o site no ar.',
      core: 'São os idiomas em que escrevo as instruções que o computador segue.',
      aiTools:
        'São os programas em que escrevo código e os assistentes de IA que aceleram o trabalho.',
    },
  },
}
