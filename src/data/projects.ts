export type Project = {
  slug: string;
  title: string;
  kind: string;
  /** Cliente real, projeto próprio ou demonstração. */
  origin: "Cliente" | "Projeto próprio" | "Demonstração";
  summary: string;
  goal: string;
  delivered: string[];
  stack?: string[];
  url: string;
  urlLabel: string;
  cover: string;
  gallery?: { src: string; alt: string }[];
  coverAlt: string;
};

export const projects: Project[] = [
  {
    slug: "sistema-odontologico",
    title: "Sistema de gestão para clínicas odontológicas",
    kind: "Sistema web",
    origin: "Demonstração",
    summary:
      "Agenda, pacientes, equipe e permissões em um só lugar, com tema claro e escuro.",
    goal: "Um sistema para a recepção de uma clínica marcar consultas, acompanhar pacientes e ver o dia de relance, sem depender de planilha. É um projeto demonstrativo, com dados fictícios, que você pode abrir e testar.",
    delivered: [
      "Agenda com novo agendamento, bloqueio de conflito de horário por profissional e fluxo de status da consulta",
      "Cadastro e ficha do paciente, com próximas consultas e histórico",
      "Usuários, grupos e permissões de acesso",
      "Notificações, painel com indicadores e tema claro e escuro",
      "Mais de 130 testes automatizados",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Vitest",
      "Turborepo",
    ],
    url: "https://sistema-odontologico-demo.vercel.app",
    urlLabel: "Abrir a demonstração",
    cover: "/projetos/odontologico-agenda.jpg",
    coverAlt: "Tela de agenda do sistema, com as consultas do dia e o formulário de novo agendamento",
    gallery: [
      {
        src: "/projetos/odontologico-painel.jpg",
        alt: "Painel inicial no tema escuro, com indicadores e gráfico de receita",
      },
      {
        src: "/projetos/odontologico-paciente.jpg",
        alt: "Ficha de um paciente com próximas consultas e histórico",
      },
      {
        src: "/projetos/odontologico-notificacoes.jpg",
        alt: "Painel de notificações aberto sobre a agenda",
      },
    ],
  },
  {
    slug: "site-psicologa",
    title: "Site para psicóloga e psicanalista",
    kind: "Landing page",
    origin: "Cliente",
    summary: "Página única em domínio próprio, com identidade visual feita para a profissional.",
    goal: "Apresentar o trabalho de uma psicóloga de Presidente Prudente a quem está procurando atendimento e facilitar o primeiro contato.",
    delivered: [
      "Página única com apresentação do trabalho e seção sobre a profissional",
      "Perguntas frequentes e formulário de contato",
      "Layout responsivo, com leitura confortável no celular",
      "Publicação em domínio próprio",
    ],
    url: "https://www.thaisaraujopsico.com.br",
    urlLabel: "Visitar o site",
    cover: "/projetos/psicologa.jpg",
    coverAlt: "Abertura do site, com o nome da profissional sobre a foto do consultório",
  },
  {
    slug: "cardapio-cantinho-da-tilapia",
    title: "Cardápio digital do Cantinho da Tilápia",
    kind: "Cardápio digital",
    origin: "Cliente",
    summary: "Cardápio por categorias, com busca, fotos, preços e aviso de aberto ou fechado.",
    goal: "Dar ao restaurante um cardápio que o cliente abre no celular, encontra o que quer e chama o atendimento.",
    delivered: [
      "Itens organizados por categoria, com foto, descrição e preço",
      "Busca e navegação rápida entre as seções",
      "Indicação de aberto ou fechado conforme o horário",
      "Atalhos para atendimento, redes sociais e localização",
    ],
    stack: ["Next.js", "React"],
    url: "https://cardapio-cantinho-da-tilapia.vercel.app",
    urlLabel: "Abrir o cardápio",
    cover: "/projetos/cantinho-da-tilapia.jpg",
    coverAlt: "Cardápio com as categorias no topo e a lista de porções com fotos e preços",
  },
  {
    slug: "casa-di-napoli",
    title: "Site com pedidos para a Casa Di Napoli",
    kind: "Site com pedidos",
    origin: "Cliente",
    summary: "Cardápio, carrinho e horário de funcionamento para uma pizzaria napolitana.",
    goal: "Apresentar a pizzaria e deixar o cliente montar o pedido no site antes de concluir pelo atendimento da casa.",
    delivered: [
      "Cardápio com fotos e preços e carrinho de pedidos",
      "Horário de funcionamento com aviso de aberto ou fechado",
      "Localização e canais de atendimento",
      "Ajustes de performance e acessibilidade guiados pelo Lighthouse",
    ],
    stack: ["Next.js", "React"],
    url: "https://casa-di-napolli.vercel.app",
    urlLabel: "Visitar o site",
    cover: "/projetos/casa-di-napoli.jpg",
    coverAlt: "Abertura do site da pizzaria, com a chamada principal e a barra do carrinho",
  },
  {
    slug: "diamante-ct",
    title: "Site do box Diamante CT",
    kind: "Site institucional",
    origin: "Cliente",
    summary: "Eventos, planos e localização de um box de cross training.",
    goal: "Reunir em uma página o que o aluno procura: eventos e competições, planos, onde fica e como falar com o box.",
    delivered: [
      "Carrossel de eventos e competições com link para inscrição",
      "Seções sobre o box, diferenciais e planos",
      "Localização com mapa",
      "Animações de entrada ao rolar a página e layout responsivo",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    url: "https://crossfit-eta.vercel.app",
    urlLabel: "Visitar o site",
    cover: "/projetos/diamante-ct.jpg",
    coverAlt: "Abertura do site do box, com a chamada sobre a foto de um atleta",
  },
  {
    slug: "xet-do-garimpo",
    title: "Xet do Garimpo",
    kind: "Landing page",
    origin: "Projeto próprio",
    summary: "Página de entrada de uma comunidade de ofertas, com domínio próprio.",
    goal: "Explicar em poucos segundos como a comunidade de ofertas funciona e levar o visitante a entrar no grupo.",
    delivered: [
      "Página de entrada com chamada principal e explicação do funcionamento",
      "Vitrine de ofertas que já passaram pelo grupo",
      "Medição de acessos e cliques com Google Analytics 4",
      "Publicação em domínio próprio",
    ],
    stack: ["Next.js", "React", "Google Analytics 4"],
    url: "https://xetdogarimpo.com.br",
    urlLabel: "Visitar o site",
    cover: "/projetos/xet-do-garimpo.jpg",
    coverAlt: "Abertura da página, com a chamada para entrar no grupo de ofertas",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
