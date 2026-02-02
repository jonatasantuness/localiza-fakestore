export interface Banner {
  id: string;
  src: string;
  alt: string;
  title: string;
}

export const banners: Banner[] = [
  {
    id: "blue",
    src: "/images/banners/ice-cream-blue.webp",
    alt: "Sorvete azul refrescante",
    title: "Sabores Refrescantes",
  },
  {
    id: "chocolate",
    src: "/images/banners/ice-cream-chocolate.jpg",
    alt: "Sorvete de chocolate cremoso",
    title: "Chocolate Irresistível",
  },
  {
    id: "manga",
    src: "/images/banners/ice-cream-manga.jpg",
    alt: "Sorvete de manga tropical",
    title: "Sabor Tropical",
  },
  {
    id: "vanilla",
    src: "/images/banners/ice-cream-vanilla.jpg",
    alt: "Sorvete de baunilha clássico",
    title: "Clássico da Baunilha",
  },
];
