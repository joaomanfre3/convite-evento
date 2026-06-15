/**
 * ARQUIVO DE PERSONALIZAÇÃO
 * -------------------------
 * Edite só este arquivo pra montar o convite. Os dados de exemplo são de um
 * casamento fictício, mas serve pra qualquer evento (aniversário, formatura,
 * chá...). As fotos vêm do Lorem Picsum; troque pelas reais quando quiser.
 */

// --- Evento -----------------------------------------------------------------

export const evento = {
  // Tipo aparece como um selinho no topo (ex.: "Casamento", "15 anos").
  tipo: "Casamento",
  // Título principal — para casais, os dois nomes; para festas, o nome.
  titulo: "Marina & Rafael",
  // Frase curta abaixo do título.
  convite: "Com alegria, convidamos você para celebrar o nosso grande dia.",
  // Data e hora no formato ISO "AAAA-MM-DDTHH:MM". É o alvo da contagem.
  data: "2026-12-05T16:00",
};

// Cor de destaque (hex) — tinge botões, contagem e detalhes.
export const accent = "#b08968"; // dourado suave

// --- Local ------------------------------------------------------------------

export const local = {
  nome: "Espaço Villa Jardim",
  endereco: "Rua das Acácias, 320 — Itaipava, Petrópolis",
  // Link do Google Maps (ou qualquer mapa). Botão some se ficar vazio.
  mapa: "https://maps.google.com/?q=Petropolis",
};

// --- Detalhes extras (cada item some se ficar vazio) ------------------------

export const detalhes = {
  trajamento: "Esporte fino",
  observacao: "A cerimônia começa pontualmente. Chegue com 30 minutos de antecedência.",
};

// --- Confirmação de presença (RSVP) -----------------------------------------

export const rsvp = {
  whatsapp: "5524999990000", // só números, com DDI + DDD
  mensagem: "Olá! Confirmo minha presença no casamento da Marina e do Rafael. 🎉",
};

// --- Galeria (seeds do Lorem Picsum) ----------------------------------------
// Cada seed gera sempre a mesma foto. Deixe a lista vazia pra ocultar a seção.

export const galeria: string[] = [
  "convite-01",
  "convite-02",
  "convite-03",
  "convite-04",
  "convite-05",
  "convite-06",
];
