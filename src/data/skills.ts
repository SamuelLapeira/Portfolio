import type { Localized } from "../i18n";

export const skills: { title: Localized; items: string[] }[] = [
  {
    title: { es: "Frontend", en: "Frontend" },
    items: ["React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: { es: "Backend", en: "Backend" },
    items: ["Node.js", "Laravel", "PHP", "Java", "Express.js", "RESTful APIs"],
  },
  {
    title: { es: "Bases de datos", en: "Database" },
    items: ["MySQL", "MongoDB", "SQL"],
  },
  {
    title: { es: "Herramientas", en: "Tools" },
    items: ["Git", "GitHub", "Postman", "Docker", "AWS", "Linux"],
  },
];
