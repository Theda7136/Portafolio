import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniel Coy Muñoz · Desarrollador full stack",
  description:
    "Desarrollador full stack en Envigado, Colombia. TypeScript, React, Next.js y Node.js. Disponible para trabajo remoto.",
  openGraph: {
    title: "Daniel Coy Muñoz · Desarrollador full stack",
    description: "Proyectos, open source y contacto.",
    images: ["/daniel-coy.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
