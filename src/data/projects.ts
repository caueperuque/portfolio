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
  /** Recorte para celular (726 × 738), quando o print de desktop fica ilegível reduzido. */
  coverMobile?: string;
  gallery?: { src: string; alt: string }[];
  coverAlt: string;
  /** Ocupa a largura toda na grade da página inicial (além do primeiro e do último). */
  featured?: boolean;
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
    slug: "cardapio-digital",
    title: "Cardápio digital com pedido pelo WhatsApp",
    kind: "Produto web",
    origin: "Demonstração",
    summary: "Cardápio por QR com fotos, três idiomas e um painel para o dono mudar preço e tirar do ar o que acabou.",
    goal: "Um cardápio que o cliente abre apontando a câmera para o QR da mesa, sem instalar nada, e que o dono do bar ou restaurante mantém sozinho pelo celular. É um produto demonstrativo, com um restaurante fictício, que você pode abrir e testar.",
    delivered: [
      "Cardápio com foto, busca e categorias, que abre no idioma do aparelho (português, espanhol ou inglês)",
      "Pedido montado no site e enviado pronto para o WhatsApp do restaurante, sempre em português",
      "Versão só para consulta, para casas que já trabalham com comanda ou garçom",
      "Painel do restaurante: cadastro com foto, preço e item em falta, sem depender do desenvolvedor",
      "Cartões de QR prontos para imprimir e colocar nas mesas",
      "Ajustes de acessibilidade e desempenho guiados pelo Lighthouse, com foco no celular",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Hook Form"],
    url: "https://cardapio.bmsoftwares.com.br",
    urlLabel: "Abrir a demonstração",
    cover: "/projetos/cardapio-capa.jpg",
    coverMobile: "/projetos/cardapio-capa-celular.jpg",
    coverAlt: "Cardápio no computador, com os pratos em duas colunas e o pedido montado na lateral",
    gallery: [
      {
        src: "/projetos/cardapio-celular.jpg",
        alt: "Quatro telas no celular: cardápio em espanhol, prato em destaque, pedido e painel do restaurante",
      },
      {
        src: "/projetos/cardapio-painel.jpg",
        alt: "Painel do restaurante com a lista de itens, a chave de item em falta e os botões de editar e excluir",
      },
    ],
  },
  {
    slug: "catalogo-whatsapp",
    title: "Catálogo de loja com consulta pelo WhatsApp",
    kind: "Produto web",
    origin: "Demonstração",
    summary: "Vitrine de produtos que leva o cliente ao WhatsApp da loja com a peça, a cor e o tamanho já escolhidos.",
    goal: "Uma vitrine para lojas que vendem pelo Instagram e pelo WhatsApp e não querem uma loja virtual completa: o cliente escolhe as peças e a conversa já começa com o que ele quer. É um produto demonstrativo, com uma loja fictícia, que você pode abrir e testar.",
    delivered: [
      "Catálogo com busca, categorias e página da peça com cores e tamanhos",
      "Sacola com várias peças e mensagem pronta para o WhatsApp da loja",
      "Painel do lojista: cadastro com foto, preço, cores, tamanhos e peça esgotada",
      "Feito primeiro para o celular e testado em aparelho, com tema claro e escuro",
      "Ajustes de acessibilidade e desempenho guiados pelo Lighthouse, com foco no celular",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Hook Form"],
    url: "https://catalogo.bmsoftwares.com.br",
    urlLabel: "Abrir a demonstração",
    cover: "/projetos/catalogo-capa.jpg",
    coverMobile: "/projetos/catalogo-capa-celular.jpg",
    coverAlt: "Catálogo no computador, com as peças em grade, filtros por categoria e busca",
    gallery: [
      {
        src: "/projetos/catalogo-celular.jpg",
        alt: "Quatro telas no celular: catálogo, peça com cor e tamanho, sacola e cadastro de peça no painel",
      },
      {
        src: "/projetos/catalogo-painel.jpg",
        alt: "Painel do lojista com a lista de peças, a chave de esgotado e os botões de editar e excluir",
      },
    ],
  },
  {
    slug: "site-escola-montessoriana",
    title: "Site institucional para escola montessoriana",
    kind: "Site institucional",
    origin: "Demonstração",
    featured: true,
    summary: "Método, ambientes e rotina explicados para os pais, com o ambiente da criança pela data de nascimento e visita agendada pelo WhatsApp.",
    goal: "Uma página para a escola apresentar o método Montessori a famílias que ainda não o conhecem e transformar o interesse em uma visita marcada. É um site demonstrativo, com uma escola fictícia, que você pode abrir e testar.",
    delivered: [
      "Método explicado em linguagem simples e os quatro ambientes, dos primeiros meses aos 9 anos, mostrados numa régua de idades",
      "Descubra o ambiente: pela data de nascimento, a família vê em qual ambiente a criança entra no próximo ano e já agenda a visita",
      "Rotina do dia com a opção de ver meio período ou integral e uma seção sobre a participação da família",
      "Agendamento de visita: a família preenche nome, idade da criança e período, e a mensagem sai pronta no WhatsApp da escola",
      "Ilustrações próprias dos materiais Montessori no lugar das fotos, que a escola troca pelas dela",
      "Feito primeiro para o celular, com tema claro e escuro e revisão de acessibilidade",
      "Lighthouse no celular: 100 em acessibilidade, boas práticas e SEO",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Hook Form"],
    url: "https://escola.bmsoftwares.com.br",
    urlLabel: "Abrir a demonstração",
    cover: "/projetos/escola-capa.jpg",
    coverMobile: "/projetos/escola-capa-celular.jpg",
    coverAlt: "Abertura do site da escola, com a chamada principal e a ilustração da torre rosa e das barras numéricas",
    gallery: [
      {
        src: "/projetos/escola-celular.jpg",
        alt: "Quatro telas no celular: a régua de idades dos ambientes no tema escuro, o resultado do descubra o ambiente, a rotina do dia e a confirmação do agendamento",
      },
      {
        src: "/projetos/escola-turmas.jpg",
        alt: "Seção de turmas no computador, com a régua de idades e os quatro ambientes lado a lado: Materna, Nido, Infantile e Elementar",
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
      "Layout próprio para o computador, com os itens em grade e largura máxima",
      "Indicação de aberto ou fechado conforme o horário",
      "Atalhos para atendimento, redes sociais e localização",
    ],
    stack: ["Next.js", "React"],
    url: "https://cardapio-cantinho-da-tilapia.vercel.app",
    urlLabel: "Abrir o cardápio",
    cover: "/projetos/cantinho-da-tilapia.jpg",
    coverMobile: "/projetos/cantinho-da-tilapia-capa-celular.jpg",
    coverAlt: "Cardápio no computador, com o aviso de aberto, as categorias e as porções em grade de três colunas, com fotos e preços",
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
