"use client";

import { useEffect, useMemo, useState } from "react";
import { tempoRestante } from "@/lib/contagem";

interface CountdownProps {
  // Data/hora do evento em ISO ("AAAA-MM-DDTHH:MM").
  data: string;
}

/**
 * Contagem regressiva ao vivo até o evento. A cada segundo recalcula o tempo
 * restante usando a função pura de `lib/contagem.ts`.
 *
 * Só começa a contar depois de montar no cliente (`montado`), porque depende
 * do relógio do navegador — assim o HTML do servidor e o do cliente combinam.
 */
export function Countdown({ data }: CountdownProps) {
  // Converte a data do evento pra milissegundos uma vez só.
  const alvo = useMemo(() => new Date(data).getTime(), [data]);

  const [agora, setAgora] = useState<number | null>(null);

  useEffect(() => {
    setAgora(Date.now());
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // Antes de montar, mostra zeros (placeholder estável pro SSR).
  const restante = agora === null
    ? { dias: 0, horas: 0, minutos: 0, segundos: 0, acabou: false }
    : tempoRestante(alvo, agora);

  if (restante.acabou) {
    return (
      <p className="font-serif text-2xl italic" style={{ color: "var(--color-accent)" }}>
        É hoje! Que comece a festa.
      </p>
    );
  }

  const unidades = [
    { valor: restante.dias, rotulo: "dias" },
    { valor: restante.horas, rotulo: "horas" },
    { valor: restante.minutos, rotulo: "min" },
    { valor: restante.segundos, rotulo: "seg" },
  ];

  return (
    <div className="flex justify-center gap-3 sm:gap-5">
      {unidades.map((u) => (
        <div key={u.rotulo} className="flex flex-col items-center">
          <span
            className="grid h-16 w-16 place-items-center rounded-2xl border border-[var(--color-line)] bg-[var(--color-card)] font-serif text-3xl font-semibold tnum shadow-sm sm:h-20 sm:w-20 sm:text-4xl"
            style={{ color: "var(--color-accent)" }}
          >
            {String(u.valor).padStart(2, "0")}
          </span>
          <span className="mt-2 text-xs uppercase tracking-widest text-[var(--color-soft)]">
            {u.rotulo}
          </span>
        </div>
      ))}
    </div>
  );
}
