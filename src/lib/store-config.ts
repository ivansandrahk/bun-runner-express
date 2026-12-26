// Dados da loja em um só lugar: troque aqui o nome, o WhatsApp e a taxa de entrega.
export const STORE = {
  name: "Brasa Burger",
  tagline: "Smash burgers na brasa, entregues quentes na sua porta.",
  // Somente números, com código do país e DDD (ex.: 5511912345678).
  // Vazio: o WhatsApp abre para o cliente escolher o contato.
  whatsappNumber: "5584987065678",
  deliveryFeeCents: 600,
  deliveryTime: "30–45 min",
  hours: "Todos os dias, 18h às 23h30",
} as const;
