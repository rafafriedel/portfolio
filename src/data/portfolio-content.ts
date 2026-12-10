export type Locale = "pt" | "en";

export type StackCategoryId =
  | "frontend"
  | "styling"
  | "ecommerce"
  | "backend"
  | "tools"
  | "personal";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  challenge: string;
  contribution: string;
  solution: string;
  technicalDecisions: string[];
  technologies: string[];
  learnings: string[];
};

type PortfolioContent = {
  nav: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    stack: string;
    contact: string;
  };
  ui: {
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    githubProfile: string;
    linkedinProfile: string;
    projectCoverAlt: (name: string) => string;
  };
  hero: {
    title: string;
    subtitle: string;
    location: string;
    availability: string;
    viewProjects: string;
    downloadResume: string;
  };
  about: {
    title: string;
    points: string[];
  };
  projects: {
    title: string;
    items: Array<{
      name: string;
      description: string;
      category: string;
      technologies: string[];
      image: string;
      projectUrl?: string;
      codeUrl?: string;
      note: string;
      inProgress?: boolean;
    }>;
    viewProject: string;
    viewCode: string;
    privateCode: string;
    inProgress: string;
  };
  caseStudies: {
    title: string;
    intro: string;
    readMore: string;
    confidentiality: string;
    label: string;
    notFound: string;
    backToPortfolio: string;
    viewOtherProjects: string;
    sections: {
      context: string;
      problem: string;
      challenge: string;
      contribution: string;
      solution: string;
      technicalDecisions: string;
      learnings: string;
      technologies: string;
    };
  };
  experience: {
    title: string;
    items: Array<{
      company: string;
      role: string;
      period: string;
      model: string;
      responsibilities: string[];
      technologies: string[];
    }>;
  };
  stack: {
    title: string;
    categories: Array<{ id: StackCategoryId; name: string; items: string[] }>;
  };
  brands: {
    title: string;
    intro: string;
    groups: Array<{ platform: string; context?: string; items: string[] }>;
  };
  education: {
    title: string;
    visitSite: string;
    items: Array<{ name: string; detail: string; url?: string }>;
  };
  contact: {
    title: string;
    description: string;
    ctaEmail: string;
    ctaWhatsApp: string;
    ctaLinkedIn: string;
    ctaGitHub: string;
  };
  footer: string;
};

export const links = {
  email: "rafafriedel9@gmail.com",
  github: "https://github.com/rafafriedel",
  linkedin: "https://www.linkedin.com/in/rafael-friedel/",
  whatsapp: "/api/whatsapp",
  resume: {
    pt: "/cv-rafael-friedel-pt.pdf",
    en: "/cv-rafael-friedel-en.pdf",
  },
} as const;

export const caseStudiesByLocale: Record<Locale, CaseStudy[]> = {
  pt: [
    {
      slug: "headless-checkout-cross-channel-consistency",
      title: "Checkout headless e consistência entre canais",
      summary:
        "Como sustentar consistência de comportamento em fluxos de checkout com variações por canal.",
      context:
        "Em projetos de e-commerce corporativo, diferentes canais operavam com variações de jornada e regras de checkout.",
      problem:
        "Diferenças de implementação aumentavam a chance de inconsistência no comportamento e no tratamento de dados.",
      challenge:
        "Equilibrar customização por canal com um fluxo confiável e previsível para manutenção contínua.",
      contribution:
        "Atuei na evolução de componentes e integrações do checkout headless, com foco em consistência funcional e sustentação em produção.",
      solution:
        "Padronização progressiva de contratos de integração, revisão de estados de interface e reforço de validações nos pontos críticos do fluxo.",
      technicalDecisions: [
        "Centralizar regras críticas em componentes compartilhados quando possível.",
        "Isolar customizações específicas por canal para reduzir acoplamento.",
        "Priorizar legibilidade e previsibilidade de estado em telas sensíveis.",
      ],
      technologies: ["React.js", "TypeScript", "VTEX IO", "APIs REST"],
      learnings: [
        "Consistência de contratos reduz retrabalho em times distribuídos.",
        "Fluxos críticos exigem observabilidade e tratamento explícito de exceções.",
      ],
    },
    {
      slug: "progressive-javascript-to-typescript-migration",
      title: "Migração progressiva de JavaScript para TypeScript",
      summary:
        "Migração incremental de módulos legados para TypeScript sem interromper entregas.",
      context:
        "Parte da base existente ainda em JavaScript dificultava evolução segura e manutenção de médio prazo.",
      problem:
        "A ausência de tipagem tornava contratos implícitos, aumentando risco de regressões.",
      challenge:
        "Migrar gradualmente mantendo fluxo de entregas e compatibilidade com componentes em produção.",
      contribution:
        "Participei da refatoração progressiva de componentes e contratos de integração, priorizando áreas de maior impacto.",
      solution:
        "Adoção incremental de tipagem, revisão de padrões de estado e remoção de duplicações em componentes-chave.",
      technicalDecisions: [
        "Priorizar módulos com maior recorrência de manutenção.",
        "Introduzir tipagem por fronteiras (props, payloads, retornos).",
        "Padronizar nomenclaturas para melhorar leitura em code review.",
      ],
      technologies: ["TypeScript", "React.js", "JavaScript"],
      learnings: [
        "Migração incremental reduz risco operacional em produção.",
        "Tipagem bem definida acelera onboarding e revisão técnica.",
      ],
    },
    {
      slug: "reusable-components-enterprise-applications",
      title: "Componentes reutilizáveis em aplicações corporativas",
      summary:
        "Evolução de componentes reutilizáveis para múltiplos canais de e-commerce.",
      context:
        "Canais com necessidades similares exigiam velocidade de entrega sem comprometer padrão visual e funcional.",
      problem:
        "Implementações duplicadas geravam retrabalho e inconsistências entre experiências.",
      challenge:
        "Construir componentes flexíveis para cenários variados sem perder simplicidade de manutenção.",
      contribution:
        "Atuei no desenho e evolução de componentes compartilhados, além de ajustes de integração com APIs externas.",
      solution:
        "Definição de APIs de componentes mais estáveis, variações orientadas por configuração e reforço de revisão técnica contínua.",
      technicalDecisions: [
        "Evitar abstrações prematuras e manter contratos objetivos.",
        "Concentrar customizações em pontos previsíveis de extensão.",
        "Reforçar reutilização com foco em consistência de UX.",
      ],
      technologies: ["React.js", "TypeScript", "Figma", "APIs REST"],
      learnings: [
        "Reuso eficiente depende de contratos claros e versionamento consciente.",
        "Consistência entre canais melhora manutenção e experiência final.",
      ],
    },
  ],
  en: [
    {
      slug: "headless-checkout-cross-channel-consistency",
      title: "Headless Checkout & Cross-Channel Consistency",
      summary:
        "Maintaining consistent checkout behavior while supporting channel-specific requirements.",
      context:
        "In enterprise e-commerce projects, multiple sales channels required tailored checkout journeys and business rules.",
      problem:
        "Implementation drift across channels increased the risk of inconsistent behavior and data handling.",
      challenge:
        "Balance channel-level customization with a stable, maintainable checkout flow.",
      contribution:
        "Contributed to headless checkout evolution, focusing on consistency, reliability, and production support.",
      solution:
        "Progressively standardized integration contracts, reviewed UI state transitions, and reinforced validation in critical flow steps.",
      technicalDecisions: [
        "Centralize critical rules in shared components whenever possible.",
        "Isolate channel-specific behavior to reduce coupling.",
        "Prioritize state readability in sensitive checkout interfaces.",
      ],
      technologies: ["React.js", "TypeScript", "VTEX IO", "REST APIs"],
      learnings: [
        "Contract consistency reduces rework across distributed teams.",
        "Critical flows require explicit exception handling and observability.",
      ],
    },
    {
      slug: "progressive-javascript-to-typescript-migration",
      title: "Progressive JavaScript to TypeScript Migration",
      summary:
        "Incremental migration of legacy JavaScript modules to TypeScript without blocking delivery.",
      context:
        "Parts of the codebase in JavaScript limited long-term maintainability and safe evolution.",
      problem:
        "Implicit contracts and weak typing increased uncertainty during refactoring and feature work.",
      challenge:
        "Migrate gradually while preserving delivery pace and production compatibility.",
      contribution:
        "Contributed to progressive refactoring of components and integration contracts, prioritizing high-impact areas.",
      solution:
        "Introduced types incrementally, revised state patterns, and removed duplication in key components.",
      technicalDecisions: [
        "Prioritize modules with higher maintenance frequency.",
        "Type critical boundaries first (props, payloads, return values).",
        "Standardize naming conventions for clearer code reviews.",
      ],
      technologies: ["TypeScript", "React.js", "JavaScript"],
      learnings: [
        "Incremental migration lowers operational risk in production.",
        "Clear typing improves onboarding and review efficiency.",
      ],
    },
    {
      slug: "reusable-components-enterprise-applications",
      title: "Reusable Components in Enterprise Applications",
      summary:
        "Scaling reusable components across multiple e-commerce channels.",
      context:
        "Different channels with similar needs demanded fast delivery and consistent UX.",
      problem:
        "Duplicated implementations caused rework and inconsistent behavior between channels.",
      challenge:
        "Design flexible components for diverse scenarios without increasing maintenance complexity.",
      contribution:
        "Worked on shared component evolution and API integration improvements.",
      solution:
        "Defined more stable component APIs, enabled configuration-driven variants, and reinforced continuous technical reviews.",
      technicalDecisions: [
        "Avoid premature abstractions and keep contracts objective.",
        "Concentrate customization in predictable extension points.",
        "Drive reuse through UX consistency requirements.",
      ],
      technologies: ["React.js", "TypeScript", "Figma", "REST APIs"],
      learnings: [
        "Effective reuse depends on clear contracts and deliberate versioning.",
        "Cross-channel consistency improves maintainability and user experience.",
      ],
    },
  ],
};

export const portfolioContent: Record<Locale, PortfolioContent> = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      projects: "Projetos",
      experience: "Experiência",
      stack: "Tecnologias",
      contact: "Contato",
    },
    ui: {
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      languageLabel: "Idioma",
      githubProfile: "Perfil no GitHub",
      linkedinProfile: "Perfil no LinkedIn",
      projectCoverAlt: (name) => `Capa do projeto ${name}`,
    },
    hero: {
      title: "Desenvolvedor Front-End criando experiências digitais escaláveis.",
      subtitle:
        "Desenvolvedor especializado em React, TypeScript e aplicações web, com experiência em projetos corporativos, e-commerce e integrações.",
      location: "Blumenau, Brasil",
      availability: "Disponível para novas oportunidades remotas",
      viewProjects: "Ver projetos",
      downloadResume: "Baixar currículo",
    },
    about: {
      title: "Sobre mim",
      points: [
        "Experiência prática com desenvolvimento Front-End para aplicações corporativas e e-commerce.",
        "Atuação em componentes reutilizáveis, integrações com APIs e evolução de aplicações em produção.",
        "Vivência com checkout headless, manutenção de consistência entre canais e refatoração de JavaScript para TypeScript.",
        "Interesse contínuo em arquitetura de aplicações, performance e qualidade de código.",
      ],
    },
    projects: {
      title: "Projetos em destaque",
      items: [
        {
          name: "CarDetail",
          description:
            "Agenda para uma estética automotiva: clientes reservam pelo celular e o administrador gerencia serviços e atendimentos. Controle de capacidade da agenda, login com sessão segura e aviso de novas reservas pela API oficial do WhatsApp.",
          category: "Projeto para cliente",
          technologies: [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "PostgreSQL",
            "Next.js",
            "TypeScript",
            "PWA",
            "Docker",
          ],
          image: "/projects/cardetail-cover.svg",
          codeUrl: "https://github.com/rafafriedel/cardetail",
          note: "Em desenvolvimento para um cliente real.",
          inProgress: true,
        },
        {
          name: "BarberManager",
          description:
            "Sistema de gestão para barbearias: clientes, barbeiros, serviços, agendamentos, pagamentos e comissões. API REST em camadas com autenticação JWT e front-end em React.",
          category: "Projeto acadêmico",
          technologies: [
            "React",
            "TypeScript",
            "TanStack Query",
            "Node.js",
            "Express",
            "Prisma",
            "MySQL",
            "Vitest",
          ],
          image: "/projects/barbermanager-cover.svg",
          codeUrl: "https://github.com/rafafriedel/barber-manager",
          note: "Desenvolvido na disciplina Fábrica de Software (Uniasselvi).",
        },
        {
          name: "Este portfólio",
          description:
            "Site bilíngue (PT/EN) com estudos de caso, currículo em PDF gerado por script e contato por WhatsApp sem expor o número no código.",
          category: "Projeto pessoal",
          technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
          image: "/projects/portfolio-cover.svg",
          codeUrl: "https://github.com/rafafriedel/portfolio",
          note: "Código aberto.",
        },
        {
          name: "E-commerce Samsung",
          description:
            "Evolução e sustentação de sites da Samsung pela Cadastra (Samsung Member, SamShop, Shop e Estudiantes): componentes compartilhados entre canais e customizações de checkout headless.",
          category: "E-commerce corporativo",
          technologies: ["React.js", "TypeScript", "Node.js", "VTEX IO", "Kruzer"],
          image: "/projects/ecommerce-headless-cover.svg",
          note: "Projeto corporativo: detalhes internos omitidos.",
        },
      ],
      viewProject: "Ver projeto",
      viewCode: "Ver código",
      privateCode: "Código privado",
      inProgress: "Em desenvolvimento",
    },
    caseStudies: {
      title: "Estudos de caso",
      intro:
        "Estudos baseados em atividades reais, com foco técnico e confidencialidade de projetos corporativos.",
      readMore: "Ver estudo completo",
      confidentiality:
        "Observação: informações sensíveis e dados internos foram omitidos para preservar confidencialidade.",
      label: "Estudo de caso",
      notFound: "Estudo não encontrado.",
      backToPortfolio: "Voltar ao portfólio",
      viewOtherProjects: "Ver outros projetos",
      sections: {
        context: "Contexto",
        problem: "Problema",
        challenge: "Desafio técnico",
        contribution: "Minha contribuição",
        solution: "Solução implementada",
        technicalDecisions: "Decisões técnicas",
        learnings: "Aprendizados",
        technologies: "Tecnologias",
      },
    },
    experience: {
      title: "Experiência profissional",
      items: [
        {
          company: "Cadastra",
          role: "Desenvolvedor Front-End",
          period: "Novembro/2024 – Atual",
          model: "Remoto",
          responsibilities: [
            "Evolução e sustentação das plataformas de e-commerce da Samsung.",
            "Desenvolvimento com React.js, TypeScript, Node.js e VTEX IO.",
            "Evolução de componentes compartilhados e integrações em checkout headless.",
            "Atuação com a plataforma de operações de e-commerce Kruzer.",
            "Refatoração de JavaScript para TypeScript e resolução de problemas de performance e consistência de dados.",
            "Participação em code reviews.",
          ],
          technologies: ["React.js", "TypeScript", "Node.js", "VTEX IO", "Kruzer", "APIs REST"],
        },
        {
          company: "B8one",
          role: "Desenvolvedor Front-End Freelancer",
          period: "Julho/2024 – Novembro/2024",
          model: "Remoto",
          responsibilities: [
            "Desenvolvimento de lojas em Deco.cx.",
            "Criação de componentes reutilizáveis e customizações de interface.",
          ],
          technologies: ["Deco.cx", "React.js", "TypeScript"],
        },
        {
          company: "ED3 Digital",
          role: "Desenvolvedor Front-End Pleno",
          period: "Junho/2023 – Setembro/2024",
          model: "Remoto",
          responsibilities: [
            "Construção de componentes reutilizáveis com React.js e TypeScript.",
            "Implementação de interfaces responsivas a partir de Figma.",
            "Integração com APIs REST e manutenção de aplicações em produção.",
            "Uso de Docker em ambientes de desenvolvimento.",
          ],
          technologies: ["React.js", "TypeScript", "APIs REST", "Docker"],
        },
      ],
    },
    stack: {
      title: "Tecnologias",
      categories: [
        {
          id: "frontend",
          name: "Front-End",
          items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
        },
        {
          id: "styling",
          name: "Estilização",
          items: ["Tailwind CSS", "Styled Components", "Stitches"],
        },
        { id: "ecommerce", name: "E-commerce", items: ["VTEX IO", "FastStore", "Deco.cx", "Kruzer"] },
        { id: "backend", name: "Back-End e integrações", items: ["Node.js", "APIs REST"] },
        { id: "tools", name: "Ferramentas", items: ["Git", "GitHub", "Bitbucket", "Jira", "Docker", "Figma", "WordPress"] },
        {
          id: "personal",
          name: "Em projetos pessoais e acadêmicos",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "PostgreSQL",
            "Express",
            "Prisma",
            "MySQL",
            "Zod",
            "JWT",
            "Vitest",
            "Jest",
            "Testing Library",
            "TanStack Query",
            "React Router",
            "Vite",
            "PWA",
          ],
        },
      ],
    },
    brands: {
      title: "Marcas em que atuei",
      intro:
        "Projetos entregues ou mantidos nas empresas em que trabalhei (Cadastra, ED3 Digital e B8one), separados por plataforma.",
      groups: [
        {
          platform: "Samsung",
          context: "Sites da Samsung, pela Cadastra",
          items: ["Samsung Member", "Samsung SamShop", "Samsung Shop", "Samsung Estudiantes"],
        },
        {
          platform: "VTEX IO",
          items: ["Malwee", "Tommy Hilfiger", "Calvin Klein", "Cartier", "Creamy", "Skelt"],
        },
        { platform: "VTEX CMS", items: ["A.Niemeyer"] },
        { platform: "VTEX FastStore", items: ["NoaNatural", "Kappesberg"] },
        { platform: "Deco.cx", items: ["Wine", "Dental Partner"] },
        { platform: "WordPress", items: ["Lapefer", "Talenses"] },
      ],
    },
    education: {
      title: "Formação",
      visitSite: "Visitar site",
      items: [
        {
          name: "Uniasselvi",
          detail: "Bacharelado em Ciência da Computação (em andamento)",
          url: "https://www.uniasselvi.edu.br/",
        },
        {
          name: "Trybe",
          detail: "Formação Full Stack Web Developer (mais de 1.500 horas)",
          url: "https://betrybe.com/",
        },
        {
          name: "+Devs2Blu",
          detail: "Formação Java + Angular",
          url: "https://www.devs2blu.com.br/",
        },
      ],
    },
    contact: {
      title: "Vamos construir algo juntos?",
      description:
        "Aberto a oportunidades remotas e a projetos que precisem de engenharia front-end sólida e colaboração com times de produto.",
      ctaEmail: "Enviar e-mail",
      ctaWhatsApp: "Conversar no WhatsApp",
      ctaLinkedIn: "LinkedIn",
      ctaGitHub: "GitHub",
    },
    footer: "Rafael Friedel — Desenvolvedor Front-End",
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      experience: "Experience",
      stack: "Tech Stack",
      contact: "Contact",
    },
    ui: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
      githubProfile: "GitHub profile",
      linkedinProfile: "LinkedIn profile",
      projectCoverAlt: (name) => `${name} project cover`,
    },
    hero: {
      title: "Front-End Developer building scalable digital experiences.",
      subtitle:
        "Developer specialized in React, TypeScript, and web applications, with experience in corporate projects, e-commerce, and integrations.",
      location: "Blumenau, Brazil",
      availability: "Open to new remote opportunities",
      viewProjects: "View projects",
      downloadResume: "Download resume",
    },
    about: {
      title: "About me",
      points: [
        "Hands-on experience building front-end solutions for enterprise and e-commerce applications.",
        "Work on reusable components, API integrations, and the evolution of applications in production.",
        "Experience with headless checkout, cross-channel consistency, and JavaScript-to-TypeScript refactoring.",
        "Ongoing interest in application architecture, performance, and code quality.",
      ],
    },
    projects: {
      title: "Featured projects",
      items: [
        {
          name: "CarDetail",
          description:
            "Booking app for a car detailing business: customers book from their phones and the admin manages services and appointments. Schedule capacity control, secure session login, and new-booking alerts through the official WhatsApp API.",
          category: "Client project",
          technologies: [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "PostgreSQL",
            "Next.js",
            "TypeScript",
            "PWA",
            "Docker",
          ],
          image: "/projects/cardetail-cover.svg",
          codeUrl: "https://github.com/rafafriedel/cardetail",
          note: "In development for a real client.",
          inProgress: true,
        },
        {
          name: "BarberManager",
          description:
            "Management system for barbershops: clients, barbers, services, appointments, payments, and commissions. Layered REST API with JWT authentication and a React front end.",
          category: "Academic project",
          technologies: [
            "React",
            "TypeScript",
            "TanStack Query",
            "Node.js",
            "Express",
            "Prisma",
            "MySQL",
            "Vitest",
          ],
          image: "/projects/barbermanager-cover.svg",
          codeUrl: "https://github.com/rafafriedel/barber-manager",
          note: "Built for the Software Factory course (Uniasselvi).",
        },
        {
          name: "This portfolio",
          description:
            "Bilingual (PT/EN) site with case studies, a script-generated PDF resume, and WhatsApp contact without exposing the number in the code.",
          category: "Personal project",
          technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
          image: "/projects/portfolio-cover.svg",
          codeUrl: "https://github.com/rafafriedel/portfolio",
          note: "Open source.",
        },
        {
          name: "Samsung E-commerce",
          description:
            "Evolution and support of Samsung sites through Cadastra (Samsung Member, SamShop, Shop, and Estudiantes): components shared across channels and headless checkout customizations.",
          category: "Enterprise e-commerce",
          technologies: ["React.js", "TypeScript", "Node.js", "VTEX IO", "Kruzer"],
          image: "/projects/ecommerce-headless-cover.svg",
          note: "Enterprise project: internal details omitted.",
        },
      ],
      viewProject: "View project",
      viewCode: "View code",
      privateCode: "Private codebase",
      inProgress: "In development",
    },
    caseStudies: {
      title: "Case studies",
      intro:
        "Cases based on real delivery contexts, written with technical focus and enterprise confidentiality.",
      readMore: "Read full case study",
      confidentiality:
        "Note: sensitive information and internal data were intentionally omitted.",
      label: "Case study",
      notFound: "Case study not found.",
      backToPortfolio: "Back to portfolio",
      viewOtherProjects: "View other projects",
      sections: {
        context: "Context",
        problem: "Problem",
        challenge: "Technical challenge",
        contribution: "My contribution",
        solution: "Implemented solution",
        technicalDecisions: "Technical decisions",
        learnings: "Learnings",
        technologies: "Technologies",
      },
    },
    experience: {
      title: "Professional experience",
      items: [
        {
          company: "Cadastra",
          role: "Front-End Developer",
          period: "November 2024 – Present",
          model: "Remote",
          responsibilities: [
            "Evolution and support of Samsung's e-commerce platforms.",
            "Feature development with React.js, TypeScript, Node.js, and VTEX IO.",
            "Shared component evolution and headless checkout integrations.",
            "Work with the Kruzer e-commerce operations platform.",
            "JavaScript-to-TypeScript refactoring and troubleshooting of performance and data-consistency issues.",
            "Participation in code reviews.",
          ],
          technologies: ["React.js", "TypeScript", "Node.js", "VTEX IO", "Kruzer", "REST APIs"],
        },
        {
          company: "B8one",
          role: "Freelance Front-End Developer",
          period: "July 2024 – November 2024",
          model: "Remote",
          responsibilities: [
            "Storefront development with Deco.cx.",
            "Reusable component creation and UI customization.",
          ],
          technologies: ["Deco.cx", "React.js", "TypeScript"],
        },
        {
          company: "ED3 Digital",
          role: "Mid-level Front-End Developer",
          period: "June 2023 – September 2024",
          model: "Remote",
          responsibilities: [
            "Reusable component development with React.js and TypeScript.",
            "Responsive interface implementation from Figma.",
            "REST API integrations and production maintenance.",
            "Docker in development environments.",
          ],
          technologies: ["React.js", "TypeScript", "REST APIs", "Docker"],
        },
      ],
    },
    stack: {
      title: "Tech stack",
      categories: [
        {
          id: "frontend",
          name: "Front-End",
          items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
        },
        {
          id: "styling",
          name: "Styling",
          items: ["Tailwind CSS", "Styled Components", "Stitches"],
        },
        { id: "ecommerce", name: "E-commerce", items: ["VTEX IO", "FastStore", "Deco.cx", "Kruzer"] },
        { id: "backend", name: "Back-End & Integrations", items: ["Node.js", "REST APIs"] },
        { id: "tools", name: "Tools", items: ["Git", "GitHub", "Bitbucket", "Jira", "Docker", "Figma", "WordPress"] },
        {
          id: "personal",
          name: "In personal and academic projects",
          items: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "PostgreSQL",
            "Express",
            "Prisma",
            "MySQL",
            "Zod",
            "JWT",
            "Vitest",
            "Jest",
            "Testing Library",
            "TanStack Query",
            "React Router",
            "Vite",
            "PWA",
          ],
        },
      ],
    },
    brands: {
      title: "Brands I've worked on",
      intro:
        "Projects delivered or maintained at the companies I worked for (Cadastra, ED3 Digital, and B8one), grouped by platform.",
      groups: [
        {
          platform: "Samsung",
          context: "Samsung sites, through Cadastra",
          items: ["Samsung Member", "Samsung SamShop", "Samsung Shop", "Samsung Estudiantes"],
        },
        {
          platform: "VTEX IO",
          items: ["Malwee", "Tommy Hilfiger", "Calvin Klein", "Cartier", "Creamy", "Skelt"],
        },
        { platform: "VTEX CMS", items: ["A.Niemeyer"] },
        { platform: "VTEX FastStore", items: ["NoaNatural", "Kappesberg"] },
        { platform: "Deco.cx", items: ["Wine", "Dental Partner"] },
        { platform: "WordPress", items: ["Lapefer", "Talenses"] },
      ],
    },
    education: {
      title: "Education",
      visitSite: "Visit website",
      items: [
        {
          name: "Uniasselvi",
          detail: "B.Sc. in Computer Science (in progress)",
          url: "https://www.uniasselvi.edu.br/",
        },
        {
          name: "Trybe",
          detail: "Full Stack Web Developer Program (1,500+ hours)",
          url: "https://betrybe.com/",
        },
        {
          name: "+Devs2Blu",
          detail: "Java + Angular Program",
          url: "https://www.devs2blu.com.br/",
        },
      ],
    },
    contact: {
      title: "Let's build something great together.",
      description:
        "Open to remote opportunities and product-focused teams that value strong front-end engineering.",
      ctaEmail: "Send email",
      ctaWhatsApp: "Chat on WhatsApp",
      ctaLinkedIn: "LinkedIn",
      ctaGitHub: "GitHub",
    },
    footer: "Rafael Friedel — Front-End Developer",
  },
};

export const getCaseStudyBySlug = (locale: Locale, slug: string) =>
  caseStudiesByLocale[locale].find((item) => item.slug === slug);
