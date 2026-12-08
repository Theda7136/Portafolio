"use client";

import { useState } from "react";

type CaseOption = {
  label: string;
  result: string;
};

type ProjectCase = {
  id: string;
  name: string;
  title: string;
  intro: string;
  status: string;
  options: CaseOption[];
  closing: string;
  codeUrl?: string;
  featured?: boolean;
};

const cases: ProjectCase[] = [
  {
    id: "opportunity-graph",
    name: "Opportunity Graph",
    title: "Señales comerciales con evidencia, no corazonadas",
    intro:
      "Para negocios que venden a otras empresas: empresas objetivo, señales con evidencia y oportunidades con siguiente paso claro.",
    status: "Proyecto destacado · Privado",
    options: [
      {
        label: "Señales",
        result:
          "Una señal queda guardada con fecha, enlace y evidencia para revisarla antes de convertirla en oportunidad.",
      },
      {
        label: "Empresas",
        result:
          "Cada empresa objetivo queda en un directorio privado con ficha, contacto, notas y etiquetas.",
      },
      {
        label: "Oportunidades",
        result:
          "La oportunidad conecta empresa, señal y oferta, con siguiente paso y fecha de seguimiento.",
      },
      {
        label: "Radar",
        result:
          "El radar busca señales y deja recomendaciones para aceptar o descartar con revisión humana.",
      },
    ],
    closing:
      "Cada recomendación espera revisión humana antes de convertirse en oportunidad.",
    featured: true,
  },
  {
    id: "dental-marketing-ai",
    name: "Dental Marketing AI",
    title: "Contenido clínico con revisión previa",
    intro:
      "Para una clínica piloto, el material autorizado se convierte en propuestas listas para revisar.",
    status: "Privado · Clínica piloto",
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
    id: "auditor-inteligente",
    name: "Auditor Inteligente",
    title: "Un contrato no se revisa a ciegas",
    intro: "La herramienta señala riesgos para preparar mejor una negociación.",
    status: "Público · 110 pruebas",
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
    codeUrl: "https://github.com/Theda7136/Auditorinteligente",
  },
  {
    id: "opsleak",
    name: "OpsLeak",
    title: "El reporte de campo contra el presupuesto",
    intro: "Cada reporte junta lo que pasó en el proyecto y lo que costó.",
    status: "Público · Reportes de campo",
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
    codeUrl: "https://github.com/Theda7136/ops-leak",
  },
];

function ProjectPanel({ project }: { project: ProjectCase }) {
  const [selected, setSelected] = useState(0);

  return (
    <article
      className={project.featured ? "case-panel case-panel-featured" : "case-panel"}
      id={`panel-${project.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${project.id}`}
    >
      <div className="case-panel-head">
        <div>
          <p className="case-name">{project.name}</p>
          <h2>{project.title}</h2>
        </div>
        <span className="case-status">{project.status}</span>
      </div>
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
            <span className="case-button-index">{String(index + 1).padStart(2, "0")}</span>
            {option.label}
          </button>
        ))}
      </div>
      <p className="case-result" aria-live="polite">
        {project.options[selected].result}
      </p>
      <div className="case-panel-foot">
        <p className="case-closing">{project.closing}</p>
        {project.codeUrl ? (
          <a
            className="case-code-link"
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ver código
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function InteractiveCases() {
  const [activeProject, setActiveProject] = useState(cases[0].id);
  const project = cases.find((item) => item.id === activeProject) ?? cases[0];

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
        <h1>Cuatro casos, sin humo</h1>
        <p>
          Cuatro proyectos separados en pestañas para probar qué entra, qué queda
          preparado y qué revisa una persona.
        </p>
        <div className="cases-numbers">
          <div>
            <span>4</span>
            <small>proyectos para probar</small>
          </div>
          <div>
            <span>110</span>
            <small>pruebas en Auditor</small>
          </div>
        </div>
      </header>

      <section className="cases-tabs-section" aria-label="Proyectos">
        <div className="cases-tabs" role="tablist" aria-label="Elegir proyecto">
          {cases.map((item, index) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={item.id === activeProject}
              aria-controls={`panel-${item.id}`}
              className={
                item.id === activeProject ? "case-tab active" : "case-tab"
              }
              onClick={() => setActiveProject(item.id)}
            >
              <span className="case-tab-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <ProjectPanel key={project.id} project={project} />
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
