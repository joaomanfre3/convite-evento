import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { evento, accent } from "@/lib/config";

// Inter para os textos; Cormorant (serifada fina) para os títulos, que dá o
// ar de convite impresso.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: `${evento.titulo} — ${evento.tipo}`,
  description: evento.convite,
  openGraph: {
    title: `${evento.titulo} — ${evento.tipo}`,
    description: evento.convite,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: accent,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}
        // Injeta a cor de destaque do config como variável CSS global.
        style={{ ["--color-accent" as string]: accent }}
      >
        {children}
      </body>
    </html>
  );
}
