"use client";

import { galeria } from "@/lib/config";
import { fotoUrl } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";

/** Mosaico simples de fotos do casal/evento. Some se a lista estiver vazia. */
export function Galeria() {
  if (galeria.length === 0) return null;

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl font-semibold">Momentos</h2>
          <span
            className="mx-auto mt-3 block h-px w-16"
            style={{ background: "var(--color-accent)" }}
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galeria.map((seed, i) => (
            <Reveal key={seed} delay={(i % 3) * 0.08}>
              <div className="overflow-hidden rounded-xl bg-[var(--color-line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fotoUrl(seed, 500, 500)}
                  alt={`Foto ${i + 1}`}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
