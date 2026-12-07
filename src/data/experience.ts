import type { Localized } from "../i18n";

export type Job = {
  company: string;
  role: Localized;
  period: Localized;
  description: Localized[];
};

export const experience: Job[] = [
  {
    company: "PwC",
    role: { es: "HelpDesk N1", en: "HelpDesk L1" },
    period: { es: "Oct 2025 - Actualidad", en: "Oct 2025 - Present" },
    description: [
      { es: "Soporte técnico a usuarios corporativos", en: "Technical support for corporate users" },
      { es: "Resolución de incidencias", en: "Incident resolution" },
      { es: "Gestión de accesos", en: "Access management" },
      { es: "Seguimiento de tickets y cumplimiento de SLA", en: "Ticket monitoring and SLA compliance" },
    ],
  },
  {
    company: "Uniform S.L.",
    role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
    period: { es: "Abr 2025 - Jun 2025", en: "Apr 2025 - Jun 2025" },
    description: [
      { es: "Desarrollo del frontend en Angular", en: "Angular frontend development" },
      { es: "API REST", en: "REST API" },
      { es: "Módulos CRUD", en: "CRUD modules" },
      { es: "Integración con MySQL", en: "MySQL integration" },
      { es: "Gestión de clientes y pedidos", en: "Customer and order management" },
      { es: "Exportaciones en CSV y PDF", en: "Exports in CSV and PDF formats" },
    ],
  },
];
