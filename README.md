# Convite de Evento

Página de **convite digital** com contagem regressiva ao vivo, detalhes do evento, galeria de fotos e confirmação de presença pelo WhatsApp. Serve pra casamento, aniversário, 15 anos, formatura, chá — qualquer celebração. Visual elegante de convite impresso.

> Os dados de exemplo são de um casamento fictício. É só trocar pelo evento real.

## Personalização em um arquivo só

Tudo está em **`lib/config.ts`**:

- **Evento** — tipo, título (os nomes), frase do convite e a **data/hora** (que alimenta a contagem regressiva).
- **Cor de destaque** — uma linha em hex tinge o convite inteiro.
- **Local** — nome, endereço e link do mapa (o botão some se ficar vazio).
- **Detalhes** — traje e observações (cada um some se vazio).
- **RSVP** — número e mensagem do WhatsApp.
- **Galeria** — lista de fotos (deixe vazia pra ocultar a seção).

## Recursos

- **Contagem regressiva ao vivo** — dias, horas, minutos e segundos até o evento, atualizando a cada segundo.
- **Data por extenso** — "12 de setembro de 2026 às 19h", gerada da data ISO.
- **Confirmação no WhatsApp** — botão que abre a conversa já com a mensagem pronta, sem API.
- **Galeria** — mosaico de fotos com hover suave.
- **Animações de entrada** — as seções surgem conforme você rola (Framer Motion).
- **Responsivo** — feito mobile-first, que é por onde o convite circula.

## Detalhe técnico

A contagem (`lib/contagem.ts`) é **pura e testável**: recebe o instante-alvo e o "agora" como números, em vez de ler o relógio por dentro. Isso evita divergência entre servidor e cliente (o "agora" só é definido no navegador) e permite testar fixando o tempo. Validada com 8 testes, incluindo a quebra em dias/horas/minutos/segundos e a data por extenso.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Server Components)
- TypeScript
- Tailwind CSS v4
- [Framer Motion](https://www.framer.com/motion/) para as animações
- [Lucide React](https://lucide.dev/) para os ícones

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) e edite `lib/config.ts`.

## Estrutura

```
app/
  layout.tsx          Metadados, fontes e cor de destaque
  page.tsx            Monta hero, detalhes, galeria e RSVP
  globals.css         Tema elegante
components/
  Hero.tsx            Abertura com nomes e contagem
  Countdown.tsx       Contagem regressiva ao vivo
  Detalhes.tsx        Quando, onde, traje e avisos
  Galeria.tsx         Mosaico de fotos
  RSVP.tsx            Confirmação pelo WhatsApp
  Reveal.tsx          Animação de entrada reutilizável
lib/
  config.ts           ← edite aqui pra personalizar tudo
  contagem.ts         Contagem regressiva e data por extenso (testado)
  whatsapp.ts         Link wa.me e URL das fotos
```
