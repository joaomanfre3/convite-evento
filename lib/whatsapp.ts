/**
 * Monta o link wa.me, que abre a conversa do WhatsApp já com a mensagem
 * escrita — sem API, sem cadastro. O número deve ter só dígitos (DDI + DDD).
 */
export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** URL de uma foto de exemplo do Lorem Picsum, fixa por seed. */
export function fotoUrl(seed: string, w: number, h: number): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}
