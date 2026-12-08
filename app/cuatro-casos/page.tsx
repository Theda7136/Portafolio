import type { Metadata } from "next";
import InteractiveCases from "../casos/InteractiveCases";
import "../casos/casos.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-ovcz.vercel.app"),
  title: "Cuatro casos, sin humo · Daniel Coy Muñoz",
  description:
    "Cuatro proyectos de Daniel Coy separados en pestañas, con Opportunity Graph como proyecto destacado.",
  openGraph: {
    title: "Cuatro casos, sin humo",
    description:
      "Opportunity Graph, Dental Marketing AI, Auditor Inteligente y OpsLeak en pestañas para probar cada caso.",
    url: "https://portafolio-ovcz.vercel.app/cuatro-casos",
    type: "website",
    images: [
      {
        url: "/cuatro-casos/portada.png",
        width: 1200,
        height: 630,
        alt: "Cuatro casos, sin humo, con Opportunity Graph como proyecto destacado",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuatro casos, sin humo",
    description:
      "Cuatro proyectos separados en pestañas, con Opportunity Graph como proyecto destacado.",
    images: ["/cuatro-casos/portada.png"],
  },
};

export default function FourCasesPage() {
  return <InteractiveCases />;
}
