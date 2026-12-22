export interface Destaque {
  title: string;
  description: string;
  image: string;
  /** "contain" evita cortar cartazes verticais dentro do destaque. */
  imageFit?: "cover" | "contain";
  date: string;
  frequency?: string;
  href: string;
  cta?: string;
  active: boolean;
}

/**
 * Destaques exibidos na home. Mantenha `active` apenas nos itens que ainda
 * devem aparecer; o restante fica preservado para o futuro.
 */
export const DESTAQUES: Destaque[] = [
  {
    title: "Congresso de Mulheres",
    description: "O CHAMADO: QUAL OCUPAÇÃO É A TUA?",
    image: "/images/img_mulher.webp",
    date: "Dias 07 e 08 de março de 2026",
    frequency: "Missionária Trindade/Pastora Juliana Gonçalves",
    href: "/eventos",
    active: false,
  },
  {
    title: "Natal nos convida",
    description:
      "Venha celebrar conosco o nascimento de Jesus Cristo.",
    image: "/images/img-natal.png",
    imageFit: "contain",
    date: "25 de dezembro",
    frequency: "Às 19:00h",
    href: "/eventos",
    cta: "Ver detalhes",
    active: true,
  },
  {
    title: "Tarde da Vitória",
    description:
      "Cada testemunho nesta tarde é a prova de que o Senhor Jesus Cristo ainda faz milagres!",
    image: "/images/afternoon-victory.jpg",
    date: "Toda terça-feira",
    frequency: "Às 15:00h",
    href: "/agenda",
    active: true,
  },
  {
    title: "Culto de Cura e Libertação",
    description:
      "Não é só um culto, é um encontro com o Senhor Jesus Cristo que cura, liberta e transforma!",
    image: "/images/healing-service.jpg",
    date: "Toda quinta-feira",
    frequency: "Às 19:00h",
    href: "/agenda",
    active: true,
  },
];
