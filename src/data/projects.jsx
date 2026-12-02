import eddytudo from "../assets/imgs/eddytudo.jpeg";
import eddytudo2 from "../assets/imgs/eddytudo2.jpeg";
import equillibrio from "../assets/imgs/Equilibrio.jpeg";
import firebsbDesktop from "../assets/imgs/firebsb-desktop.png";
import firebsbBares from "../assets/imgs/firebsb-bares.png";
import firebsbMobile from "../assets/imgs/firebsb-mobile.png";
import studioaeDesktop from "../assets/imgs/studioae-desktop.png";
import studioaeProjetos from "../assets/imgs/studioae-projetos.png";
import studioaeMobile from "../assets/imgs/studioae-mobile.png";

export const projectsData = [
  {
    slug: "fire-bsb",
    title: "Fire BSB",
    tech: "JavaScript • MapLibre GL • Supabase",
    category: "INTERACTIVE MAP / WEB APP",
    client: "Projeto Autoral",
    role: "Full Stack Developer",
    year: "2026",
    image: firebsbDesktop,
    images: [
      { src: firebsbDesktop, label: "Mapa Interativo (Desktop)" },
      { src: firebsbBares, label: "Diretório & Filtros por Vibe (304 Bares)" },
      { src: firebsbMobile, label: "Versão Mobile", isMobile: true }
    ],
    challenge: "Mapear mais de 300 bares de Brasília em uma experiência rápida e divertida, permitindo filtrar por bairro e vibe em tempo real e decidir o rolê em grupo sem depender de listas estáticas.",
    solution: "Desenvolvi um mapa interativo customizado com MapLibre GL e OpenFreeMap integrado ao Supabase para votação em tempo real (\"Eu vou\"), seleção semanal, montagem de enquete para WhatsApp e geração de páginas estáticas otimizadas para SEO por bar.",
    link: "https://firebsb.com",
    nextSlug: "ae-studio",
    // FORMATO BANNER DESTAQUE: Ocupa a largura total da linha no topo do Bento Grid
    className: "md:col-span-2 lg:col-span-4 lg:row-span-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[450px]",
    imageClass: "object-cover"
  },
  {
    slug: "ae-studio",
    title: "AE Studio",
    tech: "React • Tailwind CSS • PHP",
    category: "Architecture & Design",
    client: "AE Studio",
    role: "Full Stack Developer",
    year: "2025",
    image: studioaeDesktop,
    images: [
      { src: studioaeDesktop, label: "Página Inicial (Desktop)" },
      { src: studioaeProjetos, label: "Portfólio & Categorias de Projetos" },
      { src: studioaeMobile, label: "Versão Mobile", isMobile: true }
    ],
    challenge: "Criar uma vitrine digital de alto padrão que transmitisse a sofisticação do escritório de arquitetura, garantindo carregamento rápido de imagens em alta resolução e navegação fluida.",
    solution: "Desenvolvi uma plataforma responsiva com galeria categorizada (Residenciais, Comerciais e Interiores), páginas individuais de projetos, formulário de orçamento e integração direta com WhatsApp e SEO.",
    link: "https://studioae.com.br",
    nextSlug: "eddytudo",
    // FORMATO DESTAQUE (Vertical Grande): Ocupa 2 colunas e 2 linhas
    className: "md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[320px] sm:min-h-[450px] lg:min-h-[700px]",
    imageClass: "object-cover"
  },
  {
    slug: "espaco-equilibrio",
    title: "Equilíbrio",
    tech: "HEALTHCARE UI",
    category: "HEALTHCARE / LANDING PAGE",
    client: "Espaço Equilíbrio",
    role: "Frontend Engineer",
    year: "2025",
    image:  equillibrio,
    challenge: "O desafio foi criar uma interface acolhedora e acessível.",
    solution: "Desenvolvi uma Landing Page focada em UX acessível para neurodivergentes.",
    nextSlug: "fire-bsb",
    // FORMATO HORIZONTAL: Ocupa 2 colunas e 1 linha no desktop para fechar o grid sem buracos
    className: "lg:col-span-2 lg:row-span-1 min-h-[260px] sm:min-h-[320px] lg:min-h-[334px]",
    imageClass: "object-cover"
  },
  {
    slug: "eddytudo",
    title: "Eddytudo",
    tech: "REACT & NODE.JS",
    category: "E-COMMERCE",
    client: "Eddytudo",
    role: "Lead Engineer",
    year: "2025",
    image: eddytudo,
    images: [eddytudo, eddytudo2],
    challenge: "Desenvolver uma plataforma de vendas versátil com busca instantânea.",
    solution: "Implementei uma arquitetura escalável com foco em performance Mobile-First.",
    link: "https://edytudo.com.br",
    nextSlug: "espaco-equilibrio",
    // FORMATO HORIZONTAL: Ocupa 2 colunas e 1 linha
    className: "lg:col-span-2 lg:row-span-1 min-h-[260px] sm:min-h-[320px] lg:min-h-[334px]",
    imageClass: "object-cover"
  }
];