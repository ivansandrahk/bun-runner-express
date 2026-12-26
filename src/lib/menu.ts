import acai200 from "@/assets/mana/acai-200.jpg";
import acai500 from "@/assets/mana/acai-500.jpg";
import baguetCamarao from "@/assets/mana/baguet-camarao.jpg";
import baguetCarne from "@/assets/mana/baguet-carne.jpg";
import baguetFrango from "@/assets/mana/baguet-frango.jpg";
import bebidaAgua from "@/assets/mana/bebida-agua.jpg";
import bebidaCocaLata from "@/assets/mana/bebida-coca-lata.jpg";
import bombaMorango from "@/assets/mana/bomba-morango.jpg";
import bombaUva from "@/assets/mana/bomba-uva.jpg";
import burgerAneisBbq from "@/assets/mana/burger-aneis-bbq.jpg";
import burgerCostelaBruta from "@/assets/mana/burger-costela-bruta.jpg";
import burgerFarolChicken from "@/assets/mana/burger-farol-chicken.jpg";
import burgerManaShrimp from "@/assets/mana/burger-mana-shrimp.jpg";
import burgerNordestino from "@/assets/mana/burger-nordestino.jpg";
import burgerPratagi from "@/assets/mana/burger-pratagi.jpg";
import burgerSmash from "@/assets/mana/burger-smash.jpg";
import burgerSmashBacon from "@/assets/mana/burger-smash-bacon.jpg";
import burgerSmashTriplo from "@/assets/mana/burger-smash-triplo.jpg";
import energGuarana from "@/assets/mana/energ-guarana.jpg";
import heroManaBurguer from "@/assets/mana/hero-mana-burguer.jpg";
import lancheBauru from "@/assets/mana/lanche-bauru.jpg";
import lancheXbacon from "@/assets/mana/lanche-xbacon.jpg";
import milkshakeChocolate from "@/assets/mana/milkshake-chocolate.jpg";
import pastelCarneSol from "@/assets/mana/pastel-carne-sol.jpg";
import pastelPizza from "@/assets/mana/pastel-pizza.jpg";
import petiscoBatata from "@/assets/mana/petisco-batata.jpg";
import petiscoBatataBacon from "@/assets/mana/petisco-batata-bacon.jpg";
import petiscoCamarao from "@/assets/mana/petisco-camarao.jpg";
import petiscoCroqueteMana from "@/assets/mana/petisco-croquete-mana.jpg";
import petiscoFrangoMana from "@/assets/mana/petisco-frango-mana.jpg";
import petiscoMacaxeira from "@/assets/mana/petisco-macaxeira.jpg";
import sucoNatural from "@/assets/mana/suco-natural.jpg";

export type CategoryId =
  | "burgers"
  | "petiscos"
  | "baguets"
  | "pasteis"
  | "bebidas"
  | "sobremesas";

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
  { id: "burgers", label: "Burguers" },
  { id: "petiscos", label: "Petiscos" },
  { id: "baguets", label: "Baguets & Lanches" },
  { id: "pasteis", label: "Pastéis" },
  { id: "bebidas", label: "Bebidas & Sucos" },
  { id: "sobremesas", label: "Shakes & Açaí" },
];

export const MENU: MenuItem[] = [
  // Burguers Artesanais (#01 ao #12)
  {
    id: "burger-01",
    name: "Anéis BBQ",
    description:
      "Pão Brioche, Carne Artesanal, Cheddar, Cebola Empanada, Barbecue e Molho Branco.",
    priceCents: 2590,
    image: burgerAneisBbq,
    category: "burgers",
    tag: "Cebola Empanada",
  },
  {
    id: "burger-02",
    name: "Nordestino o Brabo",
    description:
      "Pão Brioche, Carne 100g, Queijo Prato, Queijo Coalho, Melaço de Cana (Opcional), Carne de Sol, Molho Especial Agridoce e Batata Frita.",
    priceCents: 3550,
    image: burgerNordestino,
    category: "burgers",
    tag: "Mais Pedido",
  },
  {
    id: "burger-03",
    name: "Smash Bacon",
    description:
      "Pão Brioche, Carne Artesanal, Bacon, Cheddar, Mussarela, Batata, Salada e Molho.",
    priceCents: 3000,
    image: burgerSmashBacon,
    category: "burgers",
    tag: "Com Batata",
  },
  {
    id: "burger-04",
    name: "Smash Búrguer",
    description: "Pão Brioche, Carne Artesanal, Cheddar, Mussarela, Salada e Molho.",
    priceCents: 2490,
    image: burgerSmash,
    category: "burgers",
    tag: "Clássico",
  },
  {
    id: "burger-05",
    name: "Smash Duplo",
    description:
      "Pão Brioche, 2 Carnes Artesanais, Cheddar, Mussarela, Salada e Molho. Acompanha Batata.",
    priceCents: 3090,
    image: heroManaBurguer,
    category: "burgers",
    tag: "2 Carnes + Batata",
  },
  {
    id: "burger-06",
    name: "Smash Triplo",
    description:
      "Pão Brioche, 3 Carnes Artesanais, Cheddar, Mussarela, Salada e Molho. Acompanha Batata.",
    priceCents: 3790,
    image: burgerSmashTriplo,
    category: "burgers",
    tag: "3 Carnes + Batata",
  },
  {
    id: "burger-07",
    name: "Pratagi",
    description:
      "Pão Brioche, 200g Carne Artesanal Recheada, Mussarela, Salada e Molho. Acompanha Batata.",
    priceCents: 3070,
    image: burgerPratagi,
    category: "burgers",
    tag: "200g Recheada",
  },
  {
    id: "burger-08",
    name: "Alto Das Dunas",
    description: "Pão Brioche, Carne Artesanal, Queijo Empanado, Salada e Molho.",
    priceCents: 2590,
    image: burgerPratagi,
    category: "burgers",
    tag: "Queijo Empanado",
  },
  {
    id: "burger-09",
    name: "Farol Chicken",
    description: "Pão Brioche, Frango Grelhado, Queijo Mussarela, Salada e Molho Especial.",
    priceCents: 2030,
    image: burgerFarolChicken,
    category: "burgers",
    tag: "Frango Grelhado",
  },
  {
    id: "burger-10",
    name: "Lampião",
    description:
      "Pão Brioche, 100g de Carne Artesanal, Queijo Coalho, Carne de Sol Desfiada, Molho Picante e Salada. Acompanha Batata.",
    priceCents: 3280,
    image: burgerNordestino,
    category: "burgers",
    tag: "Carne de Sol",
  },
  {
    id: "burger-11",
    name: "Costela Bruta Maná",
    description:
      "Pão Brioche, Costela Desfiada 150g, Queijo Coalho, Cheddar, Bacon Crocante, Barbecue, Cebola Grelhada e Alface.",
    priceCents: 3990,
    image: burgerCostelaBruta,
    category: "burgers",
    tag: "Chef • 150g Costela",
  },
  {
    id: "burger-12",
    name: "Maná Shrimp",
    description:
      "Pão, Carne Artesanal, Mussarela, Provolone e Shrimp Crocante. Acompanha Batata.",
    priceCents: 3470,
    image: burgerManaShrimp,
    category: "burgers",
    tag: "Camarão Crocante",
  },

  // Petiscos (#13 ao #19)
  {
    id: "petisco-13",
    name: "Macaxeira Fritas",
    description:
      "Porção generosa de macaxeira fresquinha cortada em palitos e frita até dourar.",
    priceCents: 1650,
    image: petiscoMacaxeira,
    category: "petiscos",
    tag: "Crocante",
  },
  {
    id: "petisco-14",
    name: "Batata Fritas",
    description: "Porção de batata frita sequinha, crocante e douradinha na hora.",
    priceCents: 1790,
    image: petiscoBatata,
    category: "petiscos",
    tag: "Clássico",
  },
  {
    id: "petisco-15",
    name: "Batata c/ Bacon e Cheddar",
    description:
      "Porção de batata frita crocante coberta com muito molho cheddar cremoso e bacon crocante.",
    priceCents: 2480,
    image: petiscoBatataBacon,
    category: "petiscos",
    tag: "Sucesso",
  },
  {
    id: "petisco-16",
    name: "Camarão à Milanesa com Fritas",
    description:
      "Porção especial de camarão empanado à milanesa crocante acompanhado de batatas fritas.",
    priceCents: 5770,
    image: petiscoCamarao,
    category: "petiscos",
    tag: "Para Compartilhar",
  },
  {
    id: "petisco-17",
    name: "Frango Maná com Batata, Bacon e Cheddar",
    description:
      "Filé de frango empanado crocante com porção de batata frita, bacon crocante e cheddar cremoso.",
    priceCents: 5500,
    image: petiscoFrangoMana,
    category: "petiscos",
    tag: "Especial da Casa",
  },
  {
    id: "petisco-19",
    name: "Croquete Maná com Molho Especial",
    description:
      "Porção de croquetes artesanais da casa bem recheados e crocantes com molho especial Maná.",
    priceCents: 3590,
    image: petiscoCroqueteMana,
    category: "petiscos",
    tag: "Artesanal",
  },

  // Baguets & Lanches (#21 ao #26)
  {
    id: "baguet-21",
    name: "Baguet de Camarão",
    description:
      "Pão baguet fresquinho com camarão temperado, mussarela, salada e molho especial.",
    priceCents: 3280,
    image: baguetCamarao,
    category: "baguets",
    tag: "Especial",
  },
  {
    id: "baguet-22",
    name: "Baguet de Carne",
    description:
      "Pão baguet recheado com carne suculenta, mussarela derretida, salada e molho especial.",
    priceCents: 2690,
    image: baguetCarne,
    category: "baguets",
    tag: "Tradicional",
  },
  {
    id: "baguet-23",
    name: "Baguet de Frango",
    description:
      "Pão baguet com frango temperado, mussarela, cheddar, salada e molho especial.",
    priceCents: 2500,
    image: baguetFrango,
    category: "baguets",
    tag: "Cheddar & Mussarela",
  },
  {
    id: "lanche-24",
    name: "Bauru",
    description: "Pão, carne, ovo, mussarela, presunto, molho e salada.",
    priceCents: 1100,
    image: lancheBauru,
    category: "baguets",
    tag: "Mais Pedido",
  },
  {
    id: "lanche-25",
    name: "X - Bacon",
    description: "Pão, carne, bacon, ovo, queijo, presunto, salada e molho.",
    priceCents: 1730,
    image: lancheXbacon,
    category: "baguets",
    tag: "Tradicional",
  },
  {
    id: "lanche-26",
    name: "X - Salada",
    description: "Pão, carne, queijo, salada e maionese.",
    priceCents: 1000,
    image: burgerSmash,
    category: "baguets",
    tag: "Econômico",
  },

  // Pastéis Fritos (#42 ao #54)
  {
    id: "pastel-frango",
    name: "Pastel de Frango",
    description:
      "Massa sequinha e crocante frita na hora com recheio generoso de frango temperado (P: R$ 6,00 · G: R$ 13,50).",
    priceCents: 600,
    image: pastelCarneSol,
    category: "pasteis",
    tag: "P ou G",
  },
  {
    id: "pastel-carne-sol",
    name: "Pastel de Carne de Sol",
    description:
      "Pastel crocante recheado com carne de sol desfiada e temperada na manteiga (P: R$ 8,90 · G: R$ 16,90).",
    priceCents: 890,
    image: pastelCarneSol,
    category: "pasteis",
    tag: "Nordestino",
  },
  {
    id: "pastel-arraia",
    name: "Pastel de Arraia",
    description:
      "Recheio especial de carne de arraia temperada, tradição do litoral potiguar (P: R$ 7,50 · G: R$ 14,00).",
    priceCents: 750,
    image: pastelCarneSol,
    category: "pasteis",
    tag: "Sabor do Litoral",
  },
  {
    id: "pastel-queijo",
    name: "Pastel de Queijo",
    description:
      "Clássico pastel frito bem recheado com queijo derretendo (P: R$ 7,00 · G: R$ 13,50).",
    priceCents: 700,
    image: pastelPizza,
    category: "pasteis",
    tag: "P ou G",
  },
  {
    id: "pastel-pizza",
    name: "Pastel de Pizza",
    description:
      "Queijo mussarela, presunto, tomate e orégano na massa crocante (P: R$ 7,00 · G: R$ 13,50).",
    priceCents: 700,
    image: pastelPizza,
    category: "pasteis",
    tag: "P ou G",
  },
  {
    id: "pastel-misto",
    name: "Pastel Misto",
    description:
      "Combinação clássica de queijo e presunto bem recheado e crocante (P: R$ 6,50 · G: R$ 14,00).",
    priceCents: 650,
    image: pastelPizza,
    category: "pasteis",
    tag: "P ou G",
  },
  {
    id: "pastel-camarao",
    name: "Pastel de Camarão",
    description:
      "Pastel frito crocante com recheio cremoso de camarão temperado (tamanho P).",
    priceCents: 1000,
    image: pastelCarneSol,
    category: "pasteis",
    tag: "Camarão",
  },

  // Bebidas & Sucos (#27 ao #41, #55 e #56)
  {
    id: "beb-27",
    name: "Coca-Cola Lata",
    description: "Coca-Cola lata 350 ml bem gelada.",
    priceCents: 600,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "Gelada",
  },
  {
    id: "beb-28",
    name: "Guaraná Lata",
    description: "Guaraná Antarctica lata 350 ml bem gelado.",
    priceCents: 600,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "Gelada",
  },
  {
    id: "beb-29",
    name: "Coca-Cola 1L",
    description: "Coca-Cola garrafa 1 Litro gelada.",
    priceCents: 1300,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "1 Litro",
  },
  {
    id: "beb-30",
    name: "Pepsi 1L",
    description: "Pepsi garrafa 1 Litro gelada.",
    priceCents: 1100,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "1 Litro",
  },
  {
    id: "beb-31",
    name: "Guaraná 1L",
    description: "Guaraná garrafa 1 Litro gelado.",
    priceCents: 1100,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "1 Litro",
  },
  {
    id: "beb-32",
    name: "Coca-Cola 2L",
    description: "Coca-Cola 2 Litros ideal para dividir com a galera.",
    priceCents: 1800,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "Família 2L",
  },
  {
    id: "beb-33",
    name: "Guaraná 2L",
    description: "Guaraná 2 Litros bem gelado.",
    priceCents: 1600,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "Família 2L",
  },
  {
    id: "beb-34",
    name: "Coca-Cola KS",
    description: "Coca-Cola KS 290 ml na garrafinha de vidro super gelada.",
    priceCents: 500,
    image: bebidaCocaLata,
    category: "bebidas",
    tag: "Clássica KS",
  },
  {
    id: "beb-55",
    name: "Água com Gás",
    description: "Água mineral com gás 500 ml bem gelada.",
    priceCents: 350,
    image: bebidaAgua,
    category: "bebidas",
    tag: "Com Gás",
  },
  {
    id: "beb-56",
    name: "Água sem Gás",
    description: "Água mineral sem gás 500 ml bem gelada.",
    priceCents: 300,
    image: bebidaAgua,
    category: "bebidas",
    tag: "Sem Gás",
  },
  {
    id: "suco-35",
    name: "Suco de Maracujá",
    description: "Suco natural de maracujá feito na hora. Opção ao leite por + R$ 1,50.",
    priceCents: 800,
    image: sucoNatural,
    category: "bebidas",
    tag: "Água ou Leite",
  },
  {
    id: "suco-36",
    name: "Suco de Uva",
    description: "Suco natural de uva docinho e refrescante. Opção ao leite por + R$ 1,50.",
    priceCents: 700,
    image: sucoNatural,
    category: "bebidas",
    tag: "Água ou Leite",
  },
  {
    id: "suco-37",
    name: "Suco de Graviola",
    description: "Suco cremoso de graviola da fruta. Opção ao leite por + R$ 1,50.",
    priceCents: 700,
    image: sucoNatural,
    category: "bebidas",
    tag: "Água ou Leite",
  },
  {
    id: "suco-38",
    name: "Suco de Acerola",
    description: "Suco natural de acerola fresquinha. Opção ao leite por + R$ 1,50.",
    priceCents: 600,
    image: sucoNatural,
    category: "bebidas",
    tag: "Água ou Leite",
  },
  {
    id: "suco-40",
    name: "Suco de Cajá",
    description: "Suco regional de cajá super refrescante. Opção ao leite por + R$ 1,50.",
    priceCents: 600,
    image: sucoNatural,
    category: "bebidas",
    tag: "Nordestino",
  },
  {
    id: "suco-41",
    name: "Suco de Cajú",
    description: "Suco natural de cajú doce e gelado. Opção ao leite por + R$ 1,50.",
    priceCents: 600,
    image: sucoNatural,
    category: "bebidas",
    tag: "Água ou Leite",
  },

  // Energéticos, Milk Shakes & Açaí (#57 ao #68)
  {
    id: "energ-57",
    name: "Guaraná Tradicional",
    description: "Energético natural de guaraná do Amazonas batido cremoso e gelado.",
    priceCents: 1000,
    image: energGuarana,
    category: "sobremesas",
    tag: "Mais Pedido",
  },
  {
    id: "energ-58",
    name: "Bomba de Morango",
    description: "Bomba energética cremosa sabor morango feita na hora.",
    priceCents: 1000,
    image: bombaMorango,
    category: "sobremesas",
    tag: "Energético",
  },
  {
    id: "energ-59",
    name: "Bomba de Chocolate",
    description: "Bomba energética super cremosa sabor chocolate.",
    priceCents: 1000,
    image: milkshakeChocolate,
    category: "sobremesas",
    tag: "Mais Pedido",
  },
  {
    id: "energ-60",
    name: "Bomba de Uva",
    description: "Bomba energética refrescante e cremosa sabor uva.",
    priceCents: 1000,
    image: bombaUva,
    category: "sobremesas",
    tag: "Sucesso",
  },
  {
    id: "shake-66",
    name: "Milk Shake de Maltine",
    description: "Milk shake cremoso de Ovomaltine batido na hora com calda de chocolate.",
    priceCents: 1700,
    image: milkshakeChocolate,
    category: "sobremesas",
    tag: "Crocante",
  },
  {
    id: "shake-67",
    name: "Milk Shake de Morango",
    description: "Milk shake cremoso sabor morango finalizado com cobertura.",
    priceCents: 1500,
    image: bombaMorango,
    category: "sobremesas",
    tag: "Clássico",
  },
  {
    id: "shake-68",
    name: "Milk Shake de Chocolate",
    description: "Milk shake encorpado de chocolate batido na hora com calda.",
    priceCents: 1500,
    image: milkshakeChocolate,
    category: "sobremesas",
    tag: "Cremoso",
  },
  {
    id: "acai-150",
    name: "Açaí & Cremes 150 ml",
    description: "Até 2 sabores de creme • 4 complementos inclusos • 1 cobertura à escolha.",
    priceCents: 1000,
    image: acai200,
    category: "sobremesas",
    tag: "150 ml",
  },
  {
    id: "acai-200",
    name: "Açaí & Cremes 200 ml",
    description: "Até 2 sabores de creme • 4 complementos inclusos • 1 cobertura à escolha.",
    priceCents: 1200,
    image: acai200,
    category: "sobremesas",
    tag: "200 ml",
  },
  {
    id: "acai-300",
    name: "Açaí & Cremes 300 ml",
    description: "Até 2 sabores de creme • 4 complementos inclusos • 1 cobertura à escolha.",
    priceCents: 1700,
    image: acai500,
    category: "sobremesas",
    tag: "300 ml",
  },
  {
    id: "acai-400",
    name: "Açaí & Cremes 400 ml",
    description: "Até 2 sabores de creme • 4 complementos inclusos • 1 cobertura à escolha.",
    priceCents: 1900,
    image: acai500,
    category: "sobremesas",
    tag: "400 ml",
  },
  {
    id: "acai-500",
    name: "Açaí & Cremes 500 ml",
    description: "Até 2 sabores de creme • 4 complementos inclusos • 1 cobertura à escolha.",
    priceCents: 2600,
    image: acai500,
    category: "sobremesas",
    tag: "500 ml",
  },
];

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}
