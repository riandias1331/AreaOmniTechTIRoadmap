import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu Site Estático - Rian Dias",
  description: "Portfólio / Landing Page feita com Next.js Static Export",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}