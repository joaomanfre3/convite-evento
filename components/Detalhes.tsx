"use client";

import { CalendarDays, MapPin, Shirt, Info } from "lucide-react";
import { evento, local, detalhes } from "@/lib/config";
import { dataPorExtenso } from "@/lib/contagem";
import { Reveal } from "./Reveal";

/** Bloco com as informações práticas do evento: quando, onde, traje e avisos. */
export function Detalhes() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-md space-y-4">
        {/* Quando */}
        <Reveal>
          <Item icon={CalendarDays} titulo="Quando">
            {dataPorExtenso(evento.data)}
          </Item>
        </Reveal>

        {/* Onde, com botão pro mapa */}
        <Reveal delay={0.1}>
          <Item icon={MapPin} titulo="Onde">
            <span className="font-medium text-[var(--color-ink)]">{local.nome}</span>
            <br />
            {local.endereco}
            {local.mapa && (
              <a
                href={local.mapa}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block font-medium underline"
                style={{ color: "var(--color-accent)" }}
              >
                Ver no mapa
              </a>
            )}
          </Item>
        </Reveal>

        {/* Traje (some se vazio) */}
        {detalhes.trajamento && (
          <Reveal delay={0.2}>
            <Item icon={Shirt} titulo="Traje">
              {detalhes.trajamento}
            </Item>
          </Reveal>
        )}

        {/* Observação (some se vazia) */}
        {detalhes.observacao && (
          <Reveal delay={0.3}>
            <Item icon={Info} titulo="Importante">
              {detalhes.observacao}
            </Item>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Item({
  icon: Icon,
  titulo,
  children,
}: {
  icon: typeof MapPin;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] p-5">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
        style={{ background: "color-mix(in srgb, var(--color-accent) 14%, transparent)" }}
      >
        <Icon size={20} style={{ color: "var(--color-accent)" }} />
      </div>
      <div>
        <h3 className="font-serif text-xl">{titulo}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--color-soft)]">{children}</p>
      </div>
    </div>
  );
}
