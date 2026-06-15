"use client";

import { MessageCircle } from "lucide-react";
import { rsvp } from "@/lib/config";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

/** Chamada final pra confirmar presença pelo WhatsApp. */
export function RSVP() {
  return (
    <section className="px-6 py-16">
      <Reveal className="mx-auto max-w-lg text-center">
        <h2 className="font-serif text-4xl font-semibold">Confirme sua presença</h2>
        <p className="mx-auto mt-4 max-w-sm text-[var(--color-soft)]">
          Sua presença é o nosso maior presente. Confirme pra gente se organizar
          com todo o carinho.
        </p>
        <a
          href={whatsappLink(rsvp.whatsapp, rsvp.mensagem)}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-md transition-transform hover:scale-105"
          style={{ background: "var(--color-accent)" }}
        >
          <MessageCircle size={20} />
          Confirmar no WhatsApp
        </a>
      </Reveal>
    </section>
  );
}
