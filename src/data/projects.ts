import type { Localized } from "../i18n";

export type Project = {
  title: string;
  featured: boolean;
  description: Localized;
  features: Localized[];
  technologies: string[];
  link?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Bazar La Retama",
    featured: true,
    description: {
      es: "E-commerce completo para un bazar real de La Viñuela (Málaga), hecho de principio a fin para un cliente: tienda en Angular renderizada en servidor, API propia en NestJS y un panel de administración desde el que el dueño lleva todo el negocio sin depender de nadie.",
      en: "Full e-commerce for a real bazaar in La Viñuela (Málaga), built end to end for a client: a server-rendered Angular store, a custom NestJS API and an admin panel the owner uses to run the whole business independently.",
    },
    features: [
      {
        es: "Catálogo con variantes de color y talla, stock por variante y ofertas",
        en: "Catalogue with colour and size variants, per-variant stock and offers",
      },
      {
        es: "Pedidos con historial de estados, recogida en tienda y PDF de cada pedido",
        en: "Order flow with status history, in-store pickup and a PDF for every order",
      },
      {
        es: "Autenticación con JWT y token de refresco en cookie httpOnly, contraseñas con Argon2 y verificación por email",
        en: "JWT auth with refresh token in an httpOnly cookie, Argon2 hashing and email verification",
      },
      {
        es: "Panel de administración de productos, categorías, pedidos, ofertas, usuarios y textos de la web, con importación CSV",
        en: "Admin panel for products, categories, orders, offers, users and site copy, with CSV import",
      },
      {
        es: "Registro de auditoría de cada cambio hecho desde el panel",
        en: "Audit log of every change made from the admin panel",
      },
      {
        es: "Emails transaccionales (verificación, recuperación de contraseña, pedidos) con plantillas editables desde el panel",
        en: "Transactional emails (verification, password recovery, orders) with templates editable from the admin panel",
      },
      {
        es: "API protegida con Helmet, límite de peticiones y validación con Zod, con tests en Vitest y Supertest",
        en: "Hardened API: Helmet, rate limiting and Zod validation, tested with Vitest and Supertest",
      },
      {
        es: "Renderizado en servidor para SEO e imágenes optimizadas a WebP con Sharp",
        en: "Server-side rendering for SEO and images optimised to WebP with Sharp",
      },
    ],
    technologies: ["Angular SSR", "NestJS", "TypeScript", "Prisma", "MySQL", "Tailwind CSS", "Docker"],
  },
  {
    title: "Studio55",
    featured: true,
    description: {
      es: "Web para una barbería de Viñuela (Málaga), publicada en Vercel. Hecha con el App Router de Next.js: los componentes de cliente se limitan a lo imprescindible y el resto se renderiza en el servidor. Las reservas van por Booksy y las cookies se gestionan como exige la AEPD.",
      en: "Website for a barbershop in Viñuela (Málaga), live on Vercel. Built with the Next.js App Router: client components are kept to the minimum and everything else renders on the server. Bookings go through Booksy, and the site handles cookie consent the way the Spanish data protection authority (AEPD) requires.",
    },
    features: [
      {
        es: "Galería con carta 3D interactiva: arrastre libre en ambos ejes en escritorio y giro con un toque en móvil",
        en: "Interactive 3D gallery card: free drag on both axes on desktop, tap-to-flip on mobile",
      },
      {
        es: "Logo de neón que se ilumina poco a poco al hacer scroll",
        en: "Neon wordmark that lights up progressively as you scroll",
      },
      {
        es: "Consentimiento de cookies hecho desde cero con React Context: Google Maps solo se carga al aceptar",
        en: "Cookie consent built from scratch with React Context: Google Maps only loads after acceptance",
      },
      {
        es: "Aceptar y Rechazar al mismo nivel visual, con la preferencia editable desde la política de cookies",
        en: "Accept and Reject at the same visual level, preference editable from the cookie policy page",
      },
      {
        es: "En móvil, los enlaces de Instagram preguntan si abrir la app o el navegador",
        en: "Instagram links on mobile ask whether to open the app or the browser",
      },
      {
        es: "Sistema de diseño propio con CSS Modules, sin frameworks de UI",
        en: "Custom design system with CSS Modules, no UI framework",
      },
    ],
    technologies: ["Next.js 14", "React", "JavaScript", "CSS Modules", "Vercel"],
    link: "https://studio55-navy.vercel.app",
    github: "https://github.com/SamuelLapeira/Studio55",
  },
  {
    title: "BeautyBook",
    featured: true,
    description: {
      es: "Plataforma de reservas y gestión para salones de belleza, inspirada en Fresha y Booksy. Proyecto final del Grado Superior en Desarrollo de Aplicaciones Web, hecho en equipo de dos y desplegado en AWS EC2 con frontend, backend y base de datos en instancias separadas.",
      en: "Booking and management platform for beauty salons, inspired by Fresha and Booksy. Final project of my Higher Vocational Training in Web Development, built as a team of two and deployed on AWS EC2 with frontend, backend and database on separate instances.",
    },
    features: [
      {
        es: "Web de clientes en Angular con SSR: fichas de salones, reservas, registro y perfil",
        en: "Customer site in Angular with SSR: salon pages, booking, sign-up and profile",
      },
      {
        es: "Los dueños de salones pueden dar de alta su negocio desde la web",
        en: "Salon owners can register their business from the site",
      },
      {
        es: "API REST en Laravel protegida con tokens de Sanctum",
        en: "Laravel REST API secured with Sanctum tokens",
      },
      {
        es: "Panel de administración en Laravel con acceso por roles para salones, servicios, empleados, citas, reseñas y usuarios",
        en: "Admin panel in Laravel with role-based access for salons, services, staff, appointments, reviews and users",
      },
      {
        es: "Panel de administración disponible en varios idiomas",
        en: "Admin panel available in more than one language",
      },
      {
        es: "Diseñada en Figma antes de empezar el desarrollo",
        en: "Designed in Figma before development",
      },
    ],
    technologies: ["Angular 18", "TypeScript", "Tailwind CSS", "Laravel 12", "PHP", "MySQL", "Sanctum", "AWS EC2"],
    github: "https://github.com/SamuelLapeira/BeautyBook",
  },
];
