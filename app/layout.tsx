import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Josué García | Software Developer", template: "%s | Josué García" },
  description: "Portafolio profesional de ingeniería electrónica y desarrollo de software web, móvil y backend.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-4">Saltar al contenido</a>
        <Header />
        <main id="main" className="mx-auto min-h-[70vh] max-w-5xl px-5 sm:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
