/**
 * Contagem regressiva — lógica pura, sem relógio embutido.
 *
 * A função recebe o instante-alvo e o "agora" como números (milissegundos),
 * em vez de chamar `Date.now()` por dentro. Isso a deixa testável (dá pra
 * fixar o "agora") e evita divergência entre servidor e cliente: quem decide
 * a hora atual é o componente, já no navegador.
 */

export interface TempoRestante {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  acabou: boolean; // true quando o evento já chegou ou passou
}

const SEGUNDO = 1000;
const MINUTO = 60 * SEGUNDO;
const HORA = 60 * MINUTO;
const DIA = 24 * HORA;

/** Quebra a diferença entre alvo e agora em dias, horas, minutos e segundos. */
export function tempoRestante(alvoMs: number, agoraMs: number): TempoRestante {
  const diff = alvoMs - agoraMs;

  // Já passou: zera tudo e marca que acabou.
  if (diff <= 0) {
    return { dias: 0, horas: 0, minutos: 0, segundos: 0, acabou: true };
  }

  return {
    dias: Math.floor(diff / DIA),
    horas: Math.floor((diff % DIA) / HORA),
    minutos: Math.floor((diff % HORA) / MINUTO),
    segundos: Math.floor((diff % MINUTO) / SEGUNDO),
    acabou: false,
  };
}

const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

/**
 * Formata uma data ISO ("2026-09-12T19:00") por extenso, ex.:
 * "12 de setembro de 2026 às 19h00". A string é fatiada na mão pra não sofrer
 * com fuso horário (o que `new Date(iso)` faria ao assumir UTC).
 */
export function dataPorExtenso(iso: string): string {
  const [data, hora = ""] = iso.split("T");
  const [ano, mes, dia] = data.split("-").map(Number);
  if (!ano || !mes || !dia) return "";

  let texto = `${dia} de ${MESES[mes - 1]} de ${ano}`;
  const [h, min] = hora.split(":");
  if (h) texto += ` às ${h}h${min && min !== "00" ? min : ""}`;
  return texto;
}
