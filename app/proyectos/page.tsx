import type { Metadata } from "next";
import InteractiveCases from "../casos/InteractiveCases";
import "../casos/casos.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-ovcz.vercel.app"),
  title: "Proyectos para probar · Daniel Coy Muñoz",
  description:
    "Cuatro proyectos de Daniel Coy separados en pestañas, con Opportunity Graph como proyecto destacado.",
  openGraph: {
    title: "Mi portafolio se puede tocar",
    description:
      "Opportunity Graph, Dental Marketing AI, Auditor Inteligente y OpsLeak en pestañas para probar cada caso.",
    url: "https://portafolio-ovcz.vercel.app/proyectos",
    type: "website",
    images: [
      {
        url: "/casos/portada.png",
        width: 1200,
        height: 630,
        alt: "Mi portafolio se puede tocar, con Opportunity Graph como proyecto destacado",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mi portafolio se puede tocar",
    description:
      "Cuatro proyectos separados en pestañas, con Opportunity Graph como proyecto destacado.",
    images: ["/casos/portada.png"],
  },
};

export default function ProjectsPage() {
  return <InteractiveCases />;
}
