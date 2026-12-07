import type { Metadata } from "next";
import InteractiveCases from "./InteractiveCases";
import "./casos.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-ovcz.vercel.app"),
  title: "Casos para probar · Daniel Coy Muñoz",
  description:
    "Cuatro proyectos de Daniel Coy separados en pestañas, con Opportunity Graph como proyecto destacado.",
  openGraph: {
    title: "Mi portafolio se puede tocar",
    description:
      "Opportunity Graph, Dental Marketing AI, Auditor Inteligente y OpsLeak en pestañas para probar cada caso.",
    url: "https://portafolio-ovcz.vercel.app/casos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mi portafolio se puede tocar",
    description:
      "Cuatro proyectos separados en pestañas, con Opportunity Graph como proyecto destacado.",
  },
};

export default function CasesPage() {
  return <InteractiveCases />;
}
