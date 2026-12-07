"use client";

import { useState } from "react";

type CaseOption = {
  label: string;
  result: string;
};

type ProjectCase = {
  name: string;
  title: string;
  intro: string;
  options: CaseOption[];
  closing: string;
};

const cases: ProjectCase[] = [
  {
    name: "Dental Marketing AI",
    title: "Contenido clínico con revisión previa",
    intro:
      "Para una clínica piloto, el material autorizado se convierte en propuestas listas para revisar.",
    options: [
      {
        label: "Foto",
        result:
          "La foto queda como propuesta con texto adaptado para Facebook o Instagram y espera revisión manual.",
      },
      {
        label: "Reel",
        result:
          "El video queda como propuesta para revisar antes de elegir Facebook, Instagram o TikTok.",
      },
      {
        label: "Anuncio 30 s",
        result:
          "El anuncio vertical se prepara con guion editable y queda guardado para revisión.",
      },
      {
        label: "Texto",
        result:
          "La idea queda como texto con llamado a la acción y espera aprobación antes de publicarse.",
      },
    ],
    closing: "Nada se publica sin revisión manual.",
  },
  {
    name: "Auditor Inteligente",
    title: "Un contrato no se revisa a ciegas",
    intro: "La herramienta señala riesgos para preparar mejor una negociación.",
    options: [
      {
        label: "Reglas locales",
        result:
          "El análisis marca riesgos con reglas locales y deja las citas listas para revisar.",
      },
      {
        label: "Gemini",
        result:
          "Gemini revisa el contrato y cada riesgo queda señalado con su cita para comprobarlo.",
      },
    ],
    closing: "Tiene 110 pruebas y no sustituye el criterio de un abogado.",
  },
  {
    name: "OpsLeak",
    title: "El reporte de campo contra el presupuesto",
    intro: "Cada reporte junta lo que pasó en el proyecto y lo que costó.",
    options: [
      {
        label: "Horas",
        result:
          "Las horas del reporte se suman al seguimiento del proyecto y ayudan a ver el avance real.",
      },
      {
        label: "Material",
        result:
          "El costo de material se compara contra el presupuesto para ver si el proyecto se está pasando.",
      },
      {
        label: "Notas",
        result:
          "Las notas del supervisor se revisan para señalar el cuello de botella y proponer una acción.",
      },
    ],
    closing: "Si el análisis falla, el reporte no se pierde.",
  },
];

function ProjectCard({ project }: { project: ProjectCase }) {
  const [selected, setSelected] = useState(0);

  return (
    <article className="case-card">
      <p className="case-name">{project.name}</p>
      <h2>{project.title}</h2>
      <p className="case-intro">{project.intro}</p>
      <div className="case-options" aria-label={`Opciones de ${project.name}`}>
        {project.options.map((option, index) => (
          <button
            key={option.label}
            type="button"
            className={index === selected ? "case-button active" : "case-button"}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="case-result" aria-live="polite">
        {project.options[selected].result}
      </p>
      <p className="case-closing">{project.closing}</p>
    </article>
  );
}

export default function InteractiveCases() {
  return (
    <main className="cases-shell">
      <nav className="cases-nav">
        <a href="/">Daniel Coy</a>
        <div>
          <a href="https://github.com/Theda7136" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/daniel-coy-techdev/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </nav>

      <header className="cases-header">
        <p className="cases-kicker">Portafolio interactivo</p>
        <h1>Mi portafolio se puede tocar</h1>
        <p>
          Tres casos de proyectos reales para probar qué entra, qué queda preparado y qué
          revisa una persona.
        </p>
        <div className="cases-numbers">
          <div>
            <span>3</span>
            <small>casos para probar</small>
          </div>
          <div>
            <span>110</span>
            <small>pruebas en Auditor</small>
          </div>
        </div>
      </header>

      <section className="cases-grid" aria-label="Casos de proyectos">
        {cases.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
        <article className="case-card case-card-muted">
          <p className="case-name">Opportunity Graph</p>
          <h2>También muestro lo que sigue en desarrollo</h2>
          <p className="case-intro">
            Proyecto privado para negocios que venden a otras empresas. Va en la versión
            v0.6.0-rc.1 y todavía no tiene demostración pública.
          </p>
          <p className="case-closing">Prefiero decir en qué punto va cada proyecto.</p>
        </article>
      </section>

      <section className="cases-contact">
        <h2>¿Qué tarea repites cada semana?</h2>
        <p>
          Cuéntamela por LinkedIn y te digo qué parte se puede automatizar y cuál conviene
          seguir haciendo a mano.
        </p>
        <a
          className="cases-contact-link"
          href="https://www.linkedin.com/in/daniel-coy-techdev/"
          target="_blank"
          rel="noreferrer"
        >
          Escribirme por LinkedIn
        </a>
      </section>

      <footer className="cases-footer">
        <span>© 2026 Daniel Coy Muñoz</span>
        <span>Envigado, Colombia</span>
      </footer>
    </main>
  );
}
