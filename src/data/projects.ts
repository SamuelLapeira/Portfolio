export const projects = [
  {
    title: "Bazar La Retama",

    featured: true,

    description:
      "Full e-commerce for a real bazaar in La Viñuela (Málaga), built end to end for a client: a server-rendered Angular store, a custom NestJS API and an admin panel the owner uses to run the whole business independently.",

    features: [
      "Catalogue with colour and size variants, per-variant stock and offers",
      "Order flow with status history, in-store pickup and a PDF for every order",
      "JWT auth with refresh token in an httpOnly cookie, Argon2 hashing and email verification",
      "Admin panel for products, categories, orders, offers, users and site copy, with CSV import",
      "Audit log of every change made from the admin panel",
      "Transactional emails (verification, password recovery, orders) with templates editable from the admin panel",
      "Hardened API: Helmet, rate limiting and Zod validation, tested with Vitest and Supertest",
      "Server-side rendering for SEO and images optimised to WebP with Sharp"
    ],

    technologies: [
      "Angular SSR",
      "NestJS",
      "TypeScript",
      "Prisma",
      "MySQL",
      "Tailwind CSS",
      "Docker"
    ],

  },
  {
    title: "Studio55",

    featured: true,

    description:
      "Website for a barbershop in Viñuela (Málaga), live on Vercel. Built with the Next.js App Router: client components are kept to the minimum and everything else renders on the server. Bookings go through Booksy, and the site handles cookie consent the way the Spanish data protection authority (AEPD) requires.",

    features: [
      "Interactive 3D gallery card: free drag on both axes on desktop, tap-to-flip on mobile",
      "Neon wordmark that lights up progressively as you scroll",
      "Cookie consent built from scratch with React Context: Google Maps only loads after acceptance",
      "Accept and Reject at the same visual level, preference editable from the cookie policy page",
      "Instagram links on mobile ask whether to open the app or the browser",
      "Custom design system with CSS Modules, no UI framework"
    ],

    technologies: [
      "Next.js 14",
      "React",
      "JavaScript",
      "CSS Modules",
      "Vercel"
    ],

    link:
      "https://studio55-navy.vercel.app",

    github:
      "https://github.com/SamuelLapeira/Studio55",

  },
  {
    title: "BeautyBook",

    featured: true,

    description:
      "Booking and management platform for beauty salons, inspired by Fresha and Booksy. Final project of my Higher Vocational Training in Web Development, built as a team of two and deployed on AWS EC2 with frontend, backend and database on separate instances.",

    features: [
      "Customer site in Angular with SSR: salon pages, booking, sign-up and profile",
      "Salon owners can register their business from the site",
      "Laravel REST API secured with Sanctum tokens",
      "Admin panel in Laravel with role-based access for salons, services, staff, appointments, reviews and users",
      "Admin panel available in more than one language",
      "Designed in Figma before development"
    ],

    technologies: [
      "Angular 18",
      "TypeScript",
      "Tailwind CSS",
      "Laravel 12",
      "PHP",
      "MySQL",
      "Sanctum",
      "AWS EC2"
    ],

    github:
      "https://github.com/SamuelLapeira/BeautyBook",

  }
];

export const experience = [
  {
    company: "PwC",
    role: "HelpDesk L1",
    period: "Oct 2025 - Present",
    description: [
      "Technical support for corporate users",
      "Incident resolution",
      "Access management",
      "Ticket monitoring and SLA compliance"
    ]
  },

  {
    company: "Uniform S.L.",
    role: "Full Stack Developer",
    period: "Apr 2025 - Jun 2025",
    description: [
      "Angular frontend development",
      "API REST",
      "CRUD modules",
      "MySQL integration",
      "Customer and order management",
      "Exports in CSV and PDF formats"
    ]
  }
];