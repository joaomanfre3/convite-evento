"use client";

import { motion } from "framer-motion";
import { evento } from "@/lib/config";
import { dataPorExtenso } from "@/lib/contagem";
import { Countdown } from "./Countdown";

/** Abertura do convite: tipo, nomes, frase, data e a contagem regressiva. */
export function Hero() {
  return (
    <header className="px-6 pb-16 pt-20 text-center sm:pt-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-xs font-medium uppercase tracking-[0.4em]"
        style={{ color: "var(--color-accent)" }}
      >
        {evento.tipo}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-5 font-serif text-5xl font-semibold leading-tight sm:text-7xl"
      >
        {evento.titulo}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mx-auto mt-6 h-px w-24"
        style={{ background: "var(--color-accent)" }}
      />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mx-auto mt-6 max-w-md text-lg text-[var(--color-soft)]"
      >
        {evento.convite}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-2 font-serif text-xl italic"
      >
        {dataPorExtenso(evento.data)}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-10"
      >
        <Countdown data={evento.data} />
      </motion.div>
    </header>
  );
}
