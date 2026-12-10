export type Locale = "pt" | "en";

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
    }>;
    viewProject: string;
    viewCode: string;
    privateCode: string;
  };
  caseStudies: {
    title: string;
    intro: string;
    readMore: string;
    confidentiality: string;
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
    categories: Array<{ name: string; items: string[] }>;
  };
  education: {
    title: string;
    items: string[];
  };
  contact: {
    title: string;
    description: string;
    ctaEmail: string;
    ctaLinkedIn: string;
    ctaGitHub: string;
  };
  footer: string;
};

export const caseStudiesByLocale: Record<Locale, CaseStudy[]> = {
  pt: [
    {
      slug: "headless-checkout-cross-channel-consistency",
      title: "Headless Checkout & Cross-Channel Consistency",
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
      technologies: ["React.js", "TypeScript", "VTEX IO", "REST APIs"],
      learnings: [
        "Consistência de contratos reduz retrabalho em times distribuídos.",
        "Fluxos críticos exigem observabilidade e tratamento explícito de exceções.",
      ],
    },
    {
      slug: "progressive-javascript-to-typescript-migration",
      title: "Progressive JavaScript to TypeScript Migration",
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
      title: "Reusable Components in Enterprise Applications",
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
      technologies: ["React.js", "TypeScript", "Figma", "REST APIs"],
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
      home: "Home",
      about: "Sobre",
      projects: "Projetos",
      experience: "Experiência",
      stack: "Tech Stack",
      contact: "Contato",
    },
    hero: {
      title: "Front-End Engineer building scalable digital experiences.",
      subtitle:
        "Desenvolvedor especializado em React, TypeScript e aplicações web, com experiência em projetos corporativos, e-commerce e integrações.",
      location: "Blumenau, Brasil",
      availability: "Disponível para novas oportunidades remotas",
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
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
          name: "BarberManager",
          description:
            "Aplicação para gestão de agenda e fluxo operacional com foco em experiência de uso e organização de interface.",
          category: "Web Application",
          technologies: ["React.js", "TypeScript", "Node.js"],
          image: "/projects/barbermanager-cover.svg",
          note: "Detalhes públicos limitados.",
        },
        {
          name: "E-commerce Headless",
          description:
            "Estrutura de front-end para jornadas de compra com integração de serviços e foco em consistência entre canais.",
          category: "E-commerce",
          technologies: ["React.js", "VTEX IO", "FastStore"],
          image: "/projects/ecommerce-headless-cover.svg",
          note: "Projeto corporativo com contexto público resumido.",
        },
        {
          name: "SaaS Dashboard",
          description:
            "Interface de dashboard orientada a produtividade, componentes reutilizáveis e leitura rápida de dados.",
          category: "SaaS",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
          image: "/projects/saas-dashboard-cover.svg",
          note: "Estudo de interface e arquitetura de UI.",
        },
      ],
      viewProject: "Visualizar projeto",
      viewCode: "Ver código",
      privateCode: "Código não público",
    },
    caseStudies: {
      title: "Case studies",
      intro:
        "Estudos baseados em atividades reais, com foco técnico e confidencialidade de projetos corporativos.",
      readMore: "Ver estudo completo",
      confidentiality:
        "Observação: informações sensíveis e dados internos foram omitidos para preservar confidencialidade.",
    },
    experience: {
      title: "Experiência profissional",
      items: [
        {
          company: "Cadastra",
          role: "Front-End Developer",
          period: "Novembro/2024 – Atual",
          model: "Remoto",
          responsibilities: [
            "Evolução e sustentação de plataformas de e-commerce para cliente enterprise.",
            "Desenvolvimento com React.js, TypeScript e VTEX IO.",
            "Evolução de componentes compartilhados e integrações em checkout headless.",
            "Refatoração, modernização e resolução de problemas de performance e consistência.",
          ],
          technologies: ["React.js", "TypeScript", "VTEX IO", "FastStore", "REST APIs"],
        },
        {
          company: "ED3 Digital",
          role: "Front-End Developer Pleno",
          period: "Junho/2023 – Setembro/2024",
          model: "Remoto",
          responsibilities: [
            "Construção de componentes reutilizáveis com React.js e TypeScript.",
            "Implementação de interfaces responsivas a partir de Figma.",
            "Integração com APIs REST e manutenção de aplicações em produção.",
          ],
          technologies: ["React.js", "TypeScript", "REST APIs", "Docker"],
        },
        {
          company: "B8One",
          role: "Front-End Developer Freelancer",
          period: "Julho/2024 – Novembro/2024",
          model: "Remoto",
          responsibilities: [
            "Desenvolvimento de lojas em Deco.cx.",
            "Criação de componentes reutilizáveis e customizações de interface.",
          ],
          technologies: ["Deco.cx", "React.js", "TypeScript"],
        },
      ],
    },
    stack: {
      title: "Tech stack",
      categories: [
        {
          name: "Front-End",
          items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
        },
        {
          name: "Styling",
          items: ["Tailwind CSS", "Stitches", "Styled Components"],
        },
        { name: "E-commerce", items: ["VTEX IO", "FastStore", "Deco.cx"] },
        { name: "Back-End", items: ["Node.js", "APIs REST"] },
        { name: "Ferramentas", items: ["Git", "Docker", "Figma"] },
      ],
    },
    education: {
      title: "Formação",
      items: [
        "Ciência da Computação — Uniasselvi (em andamento)",
        "Trybe — Formação Full Stack Web Developer",
        "+Devs2Blu — Formação Java + Angular",
      ],
    },
    contact: {
      title: "Let's build something great together.",
      description:
        "Aberto para oportunidades remotas e projetos que exijam engenharia front-end sólida e colaboração com times de produto.",
      ctaEmail: "Enviar e-mail",
      ctaLinkedIn: "LinkedIn",
      ctaGitHub: "GitHub",
    },
    footer: "Rafael Friedel — Front-End Engineer",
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
    hero: {
      title: "Front-End Engineer building scalable digital experiences.",
      subtitle:
        "Developer specialized in React, TypeScript, and web applications, with experience in corporate projects, e-commerce, and integrations.",
      location: "Blumenau, Brazil",
      availability: "Open to new remote opportunities",
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
    },
    about: {
      title: "About me",
      points: [
        "Hands-on experience building front-end solutions for enterprise and e-commerce applications.",
        "Strong track record with reusable components, API integrations, and production application evolution.",
        "Experience with headless checkout, cross-channel consistency, and JavaScript-to-TypeScript refactoring.",
        "Continuous focus on application architecture, performance, and code quality.",
      ],
    },
    projects: {
      title: "Featured projects",
      items: [
        {
          name: "BarberManager",
          description:
            "Scheduling and operational management application focused on usability and clean UI organization.",
          category: "Web Application",
          technologies: ["React.js", "TypeScript", "Node.js"],
          image: "/projects/barbermanager-cover.svg",
          note: "Limited public details available.",
        },
        {
          name: "E-commerce Headless",
          description:
            "Front-end structure for commerce journeys with service integration and cross-channel consistency focus.",
          category: "E-commerce",
          technologies: ["React.js", "VTEX IO", "FastStore"],
          image: "/projects/ecommerce-headless-cover.svg",
          note: "Enterprise project with summarized public context.",
        },
        {
          name: "SaaS Dashboard",
          description:
            "Dashboard interface designed for productivity, reusable UI blocks, and fast data readability.",
          category: "SaaS",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
          image: "/projects/saas-dashboard-cover.svg",
          note: "UI and architecture study project.",
        },
      ],
      viewProject: "View project",
      viewCode: "View code",
      privateCode: "Private codebase",
    },
    caseStudies: {
      title: "Case studies",
      intro:
        "Cases based on real delivery contexts, written with technical focus and enterprise confidentiality.",
      readMore: "Read full case study",
      confidentiality:
        "Note: sensitive information and internal data were intentionally omitted.",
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
            "E-commerce platform evolution and support for an enterprise client.",
            "Feature development with React.js, TypeScript, and VTEX IO.",
            "Shared component evolution and headless checkout integrations.",
            "Refactoring and troubleshooting in performance and data-consistency scenarios.",
          ],
          technologies: ["React.js", "TypeScript", "VTEX IO", "FastStore", "REST APIs"],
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
          ],
          technologies: ["React.js", "TypeScript", "REST APIs", "Docker"],
        },
        {
          company: "B8One",
          role: "Front-End Developer Freelancer",
          period: "July 2024 – November 2024",
          model: "Remote",
          responsibilities: [
            "Storefront development with Deco.cx.",
            "Reusable component creation and UI customization.",
          ],
          technologies: ["Deco.cx", "React.js", "TypeScript"],
        },
      ],
    },
    stack: {
      title: "Tech stack",
      categories: [
        {
          name: "Front-End",
          items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
        },
        {
          name: "Styling",
          items: ["Tailwind CSS", "Stitches", "Styled Components"],
        },
        { name: "E-commerce", items: ["VTEX IO", "FastStore", "Deco.cx"] },
        { name: "Back-End", items: ["Node.js", "REST APIs"] },
        { name: "Tools", items: ["Git", "Docker", "Figma"] },
      ],
    },
    education: {
      title: "Education",
      items: [
        "Computer Science — Uniasselvi (in progress)",
        "Trybe — Full Stack Web Developer Program",
        "+Devs2Blu — Java + Angular Program",
      ],
    },
    contact: {
      title: "Let's build something great together.",
      description:
        "Open to remote opportunities and product-focused teams that value strong front-end engineering.",
      ctaEmail: "Send email",
      ctaLinkedIn: "LinkedIn",
      ctaGitHub: "GitHub",
    },
    footer: "Rafael Friedel — Front-End Engineer",
  },
};

export const getCaseStudyBySlug = (locale: Locale, slug: string) =>
  caseStudiesByLocale[locale].find((item) => item.slug === slug);
