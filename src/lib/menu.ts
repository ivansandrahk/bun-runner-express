import bacon from "@/assets/bacon.webp";
import classico from "@/assets/classico.webp";
import frango from "@/assets/frango.webp";
import fritas from "@/assets/fritas.webp";
import gorgonzola from "@/assets/gorgonzola.webp";
import milkshake from "@/assets/milkshake.webp";
import onion from "@/assets/onion.webp";
import refri from "@/assets/refri.webp";
import veggie from "@/assets/veggie.webp";

export type CategoryId = "burgers" | "acompanhamentos" | "bebidas";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  image: string;
  category: CategoryId;
  tag?: string;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "burgers", label: "Burgers" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
  { id: "bebidas", label: "Bebidas" },
];

export const MENU: MenuItem[] = [
  {
    id: "classico",
    name: "Clássico Brasa",
    description: "Smash de 120g, cheddar derretido, picles e molho da casa no pão brioche.",
    priceCents: 2890,
    image: classico,
    category: "burgers",
    tag: "Mais pedido",
  },
  {
    id: "bacon",
    name: "Duplo Bacon BBQ",
    description: "Dois smashes, cheddar em dobro, bacon crocante e barbecue defumado.",
    priceCents: 3890,
    image: bacon,
    category: "burgers",
  },
  {
    id: "gorgonzola",
    name: "Gorgonzola & Cebola",
    description: "Blend de 160g, gorgonzola cremoso, cebola caramelizada e rúcula.",
    priceCents: 3690,
    image: gorgonzola,
    category: "burgers",
  },
  {
    id: "frango",
    name: "Frango Crocante",
    description: "Frango empanado, coleslaw, picles e maionese picante.",
    priceCents: 3190,
    image: frango,
    category: "burgers",
  },
  {
    id: "veggie",
    name: "Veggie da Horta",
    description: "Burger de grão-de-bico e beterraba, abacate, tomate e molho de ervas.",
    priceCents: 3090,
    image: veggie,
    category: "burgers",
    tag: "Vegetariano",
  },
  {
    id: "fritas",
    name: "Fritas Cheddar & Bacon",
    description: "Batata rústica com cheddar cremoso e farofa de bacon.",
    priceCents: 2290,
    image: fritas,
    category: "acompanhamentos",
  },
  {
    id: "onion",
    name: "Onion Rings",
    description: "Anéis de cebola empanados com molho da casa.",
    priceCents: 1890,
    image: onion,
    category: "acompanhamentos",
  },
  {
    id: "milkshake",
    name: "Milkshake de Chocolate",
    description: "400ml, sorvete artesanal, calda de chocolate e chantilly.",
    priceCents: 1990,
    image: milkshake,
    category: "bebidas",
  },
  {
    id: "refri",
    name: "Refrigerante Lata",
    description: "350ml, bem gelado.",
    priceCents: 700,
    image: refri,
    category: "bebidas",
  },
];

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}
