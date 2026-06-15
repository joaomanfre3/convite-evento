import { Hero } from "@/components/Hero";
import { Detalhes } from "@/components/Detalhes";
import { Galeria } from "@/components/Galeria";
import { RSVP } from "@/components/RSVP";
import { evento } from "@/lib/config";

/**
 * Página única do convite. É um Server Component; só a contagem regressiva e
 * as animações rodam no cliente. A ordem aqui é a ordem da rolagem.
 */
export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-3xl">
      <Hero />
      <Detalhes />
      <Galeria />
      <RSVP />

      <footer className="px-6 pb-10 text-center font-serif text-lg italic text-[var(--color-soft)]">
        {evento.titulo}
      </footer>
    </div>
  );
}
