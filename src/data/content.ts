export type L = { pt: string; en: string };

export const profile = {
  name: "Thiago Mateus",
  location: "Brasil",
  github: "https://github.com/Thiago-Mateus0",
  linkedin: "https://www.linkedin.com/in/thiago-mateus-tech",
  // preencha para exibir o botão de e-mail no contato
  email: "thiago.mateustech@gmail.com",
  role: {
    pt: "Desenvolvedor back-end",
    en: "Back-end developer",
  } as L,
  bio: {
    pt: "Desenvolvedor de software. Construo e mantenho em produção o sistema de gestão de um estúdio fotográfico e o trIA, plataforma de provas no padrão ENEM para professores. Atuo em back-end, banco de dados e IA aplicada, com a decisão final sempre nas mãos de uma pessoa.",
    en: "Software developer. I build and maintain in production a photo studio's management system and trIA, an ENEM-style exam platform for teachers. I work on back-end, databases and applied AI, always keeping the final decision in a person's hands.",
  } as L,
};

export type Project = {
  slug: string;
  name: string;
  desc: L;
  stack: string[];
  tags: ("web" | "ai")[];
  link?: string;
  // preencha para exibir os botões nos cards
  demo?: string;
  repo?: string;
  // screenshot do card (1600×1000, 16:10) em public/projetos/<slug>.png; sem isso o card não mostra imagem
  image?: string;
  // aparece na página; os demais ficam só na tela "ver todos"
  featured?: boolean;
  // módulo de IA destacado dentro do projeto
  ai?: { name: string; desc: L; stack: string[] };
};

export const projects: Project[] = [
  {
    slug: "lifetrailer",
    featured: true,
    image: "/projetos/lifetrailer.png",
    name: "LifeTrailer",
    desc: {
      pt: "Sistema de gestão em modo quiosque (tablet) para um estúdio fotográfico, em uso diário na operação. Substitui quadros e comandas de papel com 8 módulos: Comanda, Checklist, Estoque, Escala, Horas extras, Avisos, Achados e Treinamento. Integra com o Altegio por webhook, com log de auditoria append-only garantido no banco e autenticação por PIN por aparelho.",
      en: "Kiosk-mode (tablet) management system for a photo studio, in daily use on the floor. Replaces paper boards and tabs with 8 modules: Orders, Checklist, Inventory, Schedule, Overtime, Notices, Lost & Found and Training. Integrates with Altegio via webhook, with an append-only audit log enforced at the database level and per-device PIN authentication.",
    },
    stack: ["React", "Vite", "TypeScript", "Node.js", "PostgreSQL", "PL/pgSQL", "Claude API"],
    tags: ["web", "ai"],
    demo: "https://github.com/Thiago-Mateus0/lifetrailer-studio/blob/main/docs/video/demo-lifetrailer.mp4",
    repo: "https://github.com/Thiago-Mateus0/lifetrailer-studio",
    ai: {
      name: "Merida",
      desc: {
        pt: "Assistente de IA no botão Ajuda do menu lateral. Responde dúvidas de uso com base no guia do sistema e nos tutoriais, e prepara rascunhos de Avisos, Lembretes, Achados (inclusive a partir de uma foto) e justificativas de checklist. Ela lê e sugere, mas nunca grava: a pessoa abre o rascunho no formulário normal, revisa e confirma, e o audit log registra quais campos foram alterados em relação à sugestão. O backend Node chama a API da Anthropic (Claude Haiku) com uma única ferramenta de schema estrito; o servidor valida a saída e descarta qualquer item que não tenha sido oferecido ao modelo. Guardrails: acesso conforme o perfil da sessão, interruptores e tetos de uso (mensal e diário por aparelho), tudo desligado por padrão; dados de clientes são mascarados antes de sair do servidor; assuntos financeiros e de permissão ficam fora do escopo; cada chamada registra tokens e custo, sem guardar o conteúdo enviado. Próximo uso de IA: extrair os itens da foto de uma nota fiscal e gravar tudo ou nada, só depois da confirmação humana.",
        en: "AI assistant behind the Help button in the side menu. Answers usage questions from the system guide and tutorials, and drafts Notices, Reminders, Lost & Found items (including from a photo) and checklist justifications. It reads and suggests but never writes: the user opens the draft in the regular form, reviews and confirms, and the audit log records which fields were changed from the suggestion. The Node backend calls the Anthropic API (Claude Haiku) with a single strict-schema tool; the server validates the output and discards any item that wasn't offered to the model. Guardrails: access follows the session profile, usage switches and caps (monthly and daily per device), everything off by default; customer data is masked before leaving the server; financial and permission topics are out of scope; each call logs tokens and cost without storing the content sent. Next AI use: extract line items from an invoice photo and save all-or-nothing, only after human confirmation.",
      },
      stack: ["Claude API", "tool use", "human-in-the-loop", "Node.js", "PostgreSQL"],
    },
  },
  {
    slug: "tria",
    featured: true,
    image: "/projetos/tria.png",
    name: "trIA",
    desc: {
      pt: "Plataforma em produção para professores montarem provas e simulados no padrão ENEM com apoio de IA. O professor monta, revisa e decide cada questão, e a ferramenta sugere conteúdo a partir da Matriz de Referência do ENEM. Em uso por 2 professores em 2 escolas. Back-end em Go com PostgreSQL 16 (RDS), telas em JavaScript sem framework, engine de IA em Python e site de apresentação em Astro. Infraestrutura na AWS (EC2 com Caddy, ECR, CloudFormation, Secrets Manager e CloudWatch). Mais de 1.100 funções de teste automatizado em Go, JavaScript e Python.",
      en: "Production platform for teachers to build ENEM-style exams and practice tests with AI support. The teacher builds, reviews and decides every question, and the tool suggests content based on the ENEM Reference Matrix. In use by 2 teachers at 2 schools. Go backend with PostgreSQL 16 (RDS), framework-free JavaScript front end, a Python AI engine and a presentation site in Astro. Infrastructure on AWS (EC2 with Caddy, ECR, CloudFormation, Secrets Manager and CloudWatch). Over 1,100 automated test functions across Go, JavaScript and Python.",
    },
    stack: ["Go", "PostgreSQL", "JavaScript", "Python", "AWS", "CloudFormation", "Astro"],
    tags: ["web", "ai"],
  },
  {
    slug: "bot-vagas",
    featured: true,
    image: "/projetos/bot-vagas.png",
    name: "bot-vagas",
    desc: {
      pt: "Ferramenta que encontra vagas de estágio, filtra por perfil, adapta o currículo e preenche formulários de candidatura. Busca em Greenhouse, Lever e na busca pública da Gupy, filtra por palavras-chave e gera o currículo em PDF de 1 página a partir de um único perfil, com um verificador de fatos que rejeita habilidade, empresa ou data que não esteja nele. O copiloto abre a vaga num navegador visível, preenche o que reconhece e destaca o resto, mas nunca clica, nunca marca consentimento e nunca envia: quem confere e envia é sempre uma pessoa. Decidi por isso depois de descartar a candidatura 100% automática, porque um envio errado não tem volta. Painel local com botão PARAR, rodada diária por timer do systemd, aviso no celular, dados pessoais fora do git e 280 testes automatizados com CI.",
      en: "Tool that finds internship openings, filters them by profile, tailors the résumé and fills in application forms. It searches Greenhouse, Lever and Gupy's public search, filters by keywords and generates a 1-page PDF résumé from a single profile, with a fact checker that rejects any skill, company or date not in it. The copilot opens the job in a visible browser, fills in what it recognizes and highlights the rest, but never clicks, never ticks consent boxes and never submits: a person always reviews and sends. I chose that after dropping fully automatic applications, because a wrong submission can't be undone. Local dashboard with a STOP button, daily systemd timer, phone alerts, personal data kept out of git, and 280 automated tests with CI.",
    },
    stack: ["Python", "Playwright", "FastAPI", "SQLite", "Pydantic", "systemd", "Claude API", "pytest"],
    tags: ["ai"],
    repo: "https://github.com/Thiago-Mateus0/bot-vagas",
    ai: {
      name: "Avaliador",
      desc: {
        pt: "Nota de 0 a 10 de cada vaga em relação ao perfil, dada pelo Claude Haiku. A chamada paga só roda com a flag --real, um contador de gasto aplica o teto mensal, e o currículo adaptado passa por um verificador de fatos: o que não está no perfil não entra. Dados pessoais não são enviados ao modelo nem aos logs.",
        en: "A 0 to 10 score for each job against the profile, given by Claude Haiku. The paid call only runs with the --real flag, a spend counter enforces a monthly cap, and the tailored résumé goes through a fact checker: anything not in the profile is dropped. Personal data is never sent to the model or to the logs.",
      },
      stack: ["Claude API", "verificador de fatos", "teto de gasto"],
    },
  },
  {
    slug: "arkhe-finance",
    featured: true,
    image: "/projetos/arkhe-finance.png",
    name: "Arkhé Finance",
    desc: {
      pt: "App de finanças pessoais que importa o CSV de conta e de fatura do Nubank, separa o que é gasto do que é só dinheiro passando pela conta (pagamento de fatura, Pix entre contas próprias, repasses), categoriza por regras e mostra orçamento, parcelas a vir e assinaturas no celular. Roda local, com SQLite e dinheiro em centavos inteiros, e a importação é idempotente. Tem 25 decisões de arquitetura (ADRs), testes automatizados e CI, e usa dados 100% fictícios na demonstração. A sincronização automática pelo Meu Pluggy é opcional.",
      en: "Personal finance app that imports Nubank account and card CSVs, separates real spending from money merely passing through the account (card bill payments, Pix between own accounts, pass-throughs), categorizes by rules, and shows budgets, upcoming installments and subscriptions on mobile. Runs locally on SQLite with integer-cent money, and imports are idempotent. It has 25 architecture decision records, automated tests and CI, and its demo uses 100% fictional data. Automatic sync through Meu Pluggy is optional.",
    },
    stack: ["Python", "FastAPI", "SQLite", "React", "TypeScript", "Tailwind", "pytest"],
    tags: ["web"],
    repo: "https://github.com/Thiago-Mateus0/Arkhe-finance",
  },
  {
    slug: "extrator-enem",
    image: "/projetos/extrator-enem.png",
    repo: "https://github.com/Thiago-Mateus0/extrator-enem",
    name: "Extrator ENEM",
    desc: {
      pt: "Lê a prova e o gabarito oficiais do ENEM em PDF e entrega cada questão em JSON: enunciado, alternativas, figuras, tabelas, fórmulas e a resposta certa. Foi feito para a plataforma de estudos que desenvolvo com um sócio. O que o programa não tem certeza de ter lido direito vira alerta para conferência, em vez de passar batido. A leitura é geométrica, sem IA e sem rede, e roda dentro de um sandbox (bubblewrap ou Docker) que recusa executar se o isolamento falhar. Extraiu as 90 questões do 2º dia de 2024 e de 2025, com testes e CI.",
      en: "Reads the official ENEM exam and answer-key PDFs and outputs each question as JSON: stem, choices, figures, tables, formulas and the correct answer. Built for the study platform I'm developing with a partner. Anything it isn't sure it read correctly becomes a warning for review instead of slipping through. Reading is geometric, with no AI and no network, and runs inside a sandbox (bubblewrap or Docker) that refuses to run if isolation fails. It extracted all 90 questions of day 2 from the 2024 and 2025 exams, with tests and CI.",
    },
    stack: ["Python", "PyMuPDF", "pytest", "Docker", "bubblewrap", "GitHub Actions"],
    tags: [],
  },
  {
    slug: "study-track",
    image: "/projetos/study-track.png",
    name: "Study Track",
    desc: {
      pt: "CLI em Python para acompanhar estudos. Cada sessão registra o tópico e o tempo, o programa mostra o total estudado e controla uma meta diária. Os dados ficam em JSON. Foi meu primeiro projeto no GitHub.",
      en: "Python CLI to track studying. Each session records the topic and time, and the program shows the total studied and tracks a daily goal. Data is stored in JSON. It was my first project on GitHub.",
    },
    stack: ["Python", "JSON"],
    tags: [],
    repo: "https://github.com/Thiago-Mateus0/Study-Track",
  },
];

export const focus: L = {
  pt: "Foco atual: back-end, banco de dados e IA aplicada",
  en: "Current focus: back-end, databases and applied AI",
};

export type TimelineItem = {
  period: string;
  title: L;
  place?: string;
  kind: "work" | "edu";
};

export const timeline: TimelineItem[] = [
  {
    period: "nov 2026 — ",
    title: {
      pt: "Cofundador e desenvolvedor back-end (atual)",
      en: "Co-founder and back-end developer (current)",
    },
    place: "trIA",
    kind: "work",
  },
  {
    period: "jul 2026 — ",
    title: {
      pt: "Desenvolvedor in-house (atual)",
      en: "In-house developer (current)",
    },
    place: "LifeTrailer Studio",
    kind: "work",
  },
  {
    period: "fev 2026 — ",
    title: {
      pt: "Bacharelado em Ciência da Computação (atual)",
      en: "B.Sc. in Computer Science (current)",
    },
    place: "Afya UNIMA",
    kind: "edu",
  },
];

export const learning = ["IA", "Machine Learning", "Dados"];
