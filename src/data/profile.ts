/**
 * PLACEHOLDER CONTENT — replace before shipping.
 * Fields you need to personalize: name, title, roles, bio, social links,
 * whyWorkWithMe, experience entries, techStack, softSkills copy.
 * Nothing here is wired to a backend — this file is the single source of
 * truth for every non-project section of the site.
 */

export type SocialLinks = {
  github: string;
  linkedin: string;
  email: string;
  whatsapp: string;
};

export const profile = {
  name: "Gustavo Valle",
  title: "Desarrollador",
  roles: [
    "Backend Developer",
    "Problem Solver",
    "Clean Code Enthusiast",
  ],
  social: {
    github: "https://github.com/GustavoValleBustamante",
    linkedin: "https://www.linkedin.com/in/gustavo-alonso-valle-bustamante-3521a1273/",
    email: "gusvalle13@gmail.com",
    whatsapp: "https://wa.me/000000000",
  } satisfies SocialLinks,
};

export const about = {
  bio: [
    "Soy un bachiller en ingeniería de sistemas enfocado en construir productos web rápidos, accesibles y bien estructurados. Disfruto tanto resolver problemas de lógica en el backend como cuidar el último detalle visual en el frontend.",
    "Lo que más disfruto programando es tomar un requisito ambiguo y convertirlo en una arquitectura clara: pensar en los datos, en los estados de la interfaz y en cómo se van a sentir los usuarios al usarlo.",
    "Trabajo de forma metódica: primero entiendo el problema, después diseño la solución más simple que lo resuelve bien, y recién ahí escribo código. Documento mis decisiones y pido feedback temprano en vez de tarde.",
    ],
  values: ["Aprendizaje constante", "Honestidad técnica"],
  whyWorkWithMe: [
    "Aprendo rápido",
    "Me adapto fácilmente",
    "Comunicación clara",
    "Responsabilidad",
    "Curiosidad",
    "Trabajo en equipo",
    "Autonomía",
  ],
};

export type TechCategory = "Frontend" | "Backend" | "Bases de datos" | "Herramientas";

export type TechItem = {
  name: string;
  icon: string;
};

export const techStack: Record<TechCategory, TechItem[]> = {
  Frontend: [
    { name: "JavaScript", icon: "javascript" },
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "Vue.js", icon: "vue" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "Tailwind", icon: "tailwind" },
  ],
  Backend: [
    { name: "Node.js", icon: "node" },
    { name: "Laravel", icon: "laravel" },
    { name: "Symfony", icon: "symfony" },
    { name: "PHP", icon: "php" },
    { name: "Python", icon: "python" },
  ],
  "Bases de datos": [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MySQL", icon: "mysql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "SQLite", icon: "sqlite" },
  ],
  Herramientas: [
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" },
    { name: "VS Code", icon: "vscode" },
  ],
};

export type ExperienceType =
  | "academic"
  | "freelance"
  | "self-taught"
  | "course"
  | "bootcamp";

export type ExperienceEntry = {
  id: number;
  type: ExperienceType;
  title: string;
  place: string;
  period: string;
  description: string;
};

export const experience: ExperienceEntry[] = [
  {
    id: 1,
    type: "academic",
    title: "Bachiller en Ingeniería de Sistemas",
    place: "Universidad Privada de Tacna",
    period: "2020 — 2024",
    description:
      "Formación en programación orientada a objetos, estructuras de datos, bases de datos relacionales y desarrollo web.",
  },
  {
    id: 2,
    type: "freelance",
    title: "Desarrollo de sitio web para Radio Conexión Latam",
    place: "Proyecto freelance",
    period: "2025 — presente",
    description:
      "Construí una plataforma digital orientada a fortalecer la presencia en línea de una emisora con enfoque latinoamericano.",
  },
  {
    id: 3,
    type: "freelance",
    title: "Sistema en Python de Automatizacion de Reportes Mensuales",
    place: "Proyecto freelance",
    period: "2026",
    description:
      "Desarrollé un prototipo de sistema de automatización de reportes mensuales en Python, utilizando como fuente de datos los registros de trámites documentarios almacenados en archivos Excel.",
  },
  {
    id: 4,
    type: "self-taught",
    title: "Aprendizaje autodidacta en TypeScript y arquitectura frontend",
    place: "Autoestudio",
    period: "2025 — presente",
    description:
      "Profundización en tipado avanzado, patrones de componentes y buenas prácticas de arquitectura frontend.",
  },
];

export type SoftSkill = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export const softSkills: SoftSkill[] = [
  {
    id: 1,
    title: "Comunicación",
    description: "Explico ideas técnicas de forma clara, tanto a developers como a no técnicos.",
    icon: "MessageCircle",
  },
  {
    id: 2,
    title: "Trabajo en equipo",
    description: "Colaboro bien en revisiones de código y en la planificación de tareas.",
    icon: "Users",
  },
  {
    id: 3,
    title: "Resolución de problemas",
    description: "Descompongo problemas complejos en pasos pequeños y verificables.",
    icon: "Lightbulb",
  },
  {
    id: 4,
    title: "Aprendizaje continuo",
    description: "Dedico tiempo cada semana a aprender algo nuevo del stack o del oficio.",
    icon: "GraduationCap",
  },
  {
    id: 5,
    title: "Responsabilidad",
    description: "Cumplo lo que me comprometo a entregar y aviso a tiempo si algo cambia.",
    icon: "ShieldCheck",
  },
  {
    id: 6,
    title: "Pensamiento analítico",
    description: "Analizo el porqué de un bug o una decisión antes de actuar sobre el síntoma.",
    icon: "Brain",
  },
];
