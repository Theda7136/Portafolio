import type { Metadata } from "next";
import InteractiveCases from "./InteractiveCases";
import "./casos.css";

export const metadata: Metadata = {
  title: "Casos para probar · Daniel Coy Muñoz",
  description:
    "Tres casos de proyectos de Daniel Coy: contenido clínico con revisión previa, riesgos de contrato con 110 pruebas y reportes de campo contra presupuesto.",
};

export default function CasesPage() {
  return <InteractiveCases />;
}
