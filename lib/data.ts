// Todo el contenido del sitio vive aquí. Para actualizar el portafolio, edita este archivo.

export const perfil = {
  nombre: "Daniel Coy Muñoz",
  corto: "Daniel Coy",
  foto: "/daniel-coy.png",
  intro:
    "Desarrollador full stack en Envigado, Colombia. Hago aplicaciones web con TypeScript, React, Next.js y Node.js, casi siempre para resolver un problema puntual de alguien.",
  disponible: "Disponible para trabajo remoto",
  correo: "dcoym81@gmail.com",
  github: "https://github.com/Theda7136",
  linkedin: "https://www.linkedin.com/in/daniel-coy-techdev/",
};

export const acerca = [
  "Desde 2024 trabajo con el nombre de Danic TechDev. He construido una app que arma anuncios en video para una clínica a partir de un brief, un revisor de contratos y un sistema de reportes para obras. En los tres conecto modelos como Gemini o Grok a tareas concretas, con pruebas para que no se rompan.",
];
export const busco = "Busco un equipo remoto o proyectos freelance de apps web, APIs e integraciones.";

export const experiencia = [
  {
    empresa: "Danic TechDev",
    cargo: "Fundador y desarrollador de software",
    periodo: "2024 — hoy",
    logo: "/danic-techdev.jpg",
    url: "https://www.linkedin.com/company/danictechdev/",
  },
];

type Enlace = { texto: string; url?: string };
export type Proyecto = {
  nombre: string;
  imagen: string;
  descripcion: string;
  stack: string[];
  enlaces: Enlace[];
};

export const proyectos: Proyecto[] = [
  {
    nombre: "OpsLeak",
    imagen: "/proyectos/opsleak.jpg",
    descripcion:
      "Reportes de jornada para equipos de obra. Grok lee las notas del supervisor, detecta el cuello de botella y marca el proyecto en riesgo si hace falta. El reporte se guarda antes de llamar a la IA.",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Grok"],
    enlaces: [{ texto: "Ver demo", url: "/demo-opsleak.mp4" }, { texto: "Código", url: "https://github.com/Theda7136/ops-leak" }, { texto: "En desarrollo" }],
  },
  {
    nombre: "Dental Marketing AI",
    imagen: "/proyectos/dental-marketing-ai.jpg",
    descripcion:
      "Piloto con una clínica en Medellín. Un agente revisa fotos y clips, Gemini escribe el guion por escenas y la app renderiza el anuncio con subtítulos. Nada se publica sin aprobación.",
    stack: ["Next.js", "TypeScript", "Prisma", "Gemini", "FFmpeg"],
    enlaces: [{ texto: "Ver demo", url: "/demo-dental-marketing-ai.mp4" }, { texto: "Repositorio privado" }],
  },
  {
    nombre: "Auditor Inteligente",
    imagen: "/proyectos/auditor-inteligente.jpg",
    descripcion:
      "Revisión de contratos con reglas locales y Gemini. Auditándolo encontré un regex que bloqueaba el servidor 7,2 segundos; ahora tarda 0,37 ms.",
    stack: ["Node.js", "SQLite", "Gemini", "Vitest"],
    enlaces: [
      { texto: "Ver demo", url: "/demo-auditor-inteligente.mp4" },
      { texto: "Código", url: "https://github.com/Theda7136/Auditorinteligente" },
      { texto: "Leer el caso", url: "https://www.linkedin.com/feed/update/urn:li:activity:7533407346602217472/" },
    ],
  },
];

export const openSource = [
  { repo: "gateweavehq/track", pr: 435, titulo: "Atajos X y Shift+X para seleccionar filas", estado: "Fusionado" },
  { repo: "gateweavehq/track", pr: 416, titulo: "Pruebas de accesibilidad con axe", estado: "Fusionado" },
  { repo: "gateweavehq/track", pr: 414, titulo: "Botón para copiar el enlace de un issue", estado: "Fusionado" },
  { repo: "Blandskron/KronFlow", pr: 8, titulo: "Estilos del frontend con CSP estricta", estado: "Fusionado" },
  { repo: "Blandskron/KronFlow", pr: 7, titulo: "Inbox al entrar por enlace directo", estado: "Fusionado" },
  { repo: "Blandskron/KronDocs", pr: 131, titulo: "Sesión con cookie HttpOnly y gateway", estado: "En revisión" },
] as const;

export const stack =
  "TypeScript, JavaScript, React, Next.js, Node.js, Prisma, PostgreSQL, SQLite, Playwright, Vitest, Git. APIs de Gemini, Grok y OpenAI.";
