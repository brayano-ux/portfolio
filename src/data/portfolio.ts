export const profile = {
  name: "Brayano",
  role: "Développeur Full-Stack",
  location: "Douala, Cameroun",
  email: "brayanodev@gmail.com",

  tagline:
    "Je conçois des applications web modernes, performantes et centrées sur l'utilisateur.",

  bio:
    "Étudiant en Génie Logiciel et développeur Full-Stack passionné, je développe des applications web modernes avec React, Next.js et TypeScript. J'accorde une grande importance à la qualité du code, aux performances et à l'expérience utilisateur. Mon objectif est de transformer des idées en solutions numériques utiles, élégantes et évolutives.",

  quote:
    "« Chaque projet est une nouvelle occasion d'apprendre, de progresser et de créer de la valeur grâce au code. »",

  availability:
    "Disponible pour des stages, missions freelance et collaborations.",

  cvUrl: "/images/cv.pdf",
};

export const stats = [
  { value: "5+", label: "Technologies maîtrisées", suffix: "" },
  { value: "10+", label: "Projets réalisés", suffix: "" },
  { value: "2+", label: "Années d'expérience", suffix: "" },
  { value: "100%", label: "Engagement", suffix: "" },
];

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#avis", label: "Témoignages" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  {
    category: "Frontend",
    icon: "display" as const,
    items: [
      "React",
      "Angular",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "JavaScript",
      "React Native",
    ],
  },

  {
    category: "Backend",
    icon: "server" as const,
    items: [
      "PHP",
      "Python",
      "Java",
      "SQL",
      "Firebase",
      "REST API",
    ],
  },

  {
    category: "Outils & DevOps",
    icon: "wrench" as const,
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "VS Code",
      "Figma",
    ],
  },

  {
    category: "Soft Skills",
    icon: "brain" as const,
    items: [
      "Résolution de problèmes",
      "Autonomie",
      "Apprentissage rapide",
      "Curiosité",
      "Travail d'équipe",
    ],
  },
];

export const projects = [
  {
    image: "/images/amina.png",

    title: "Édition Baobab",

    description:
      "Plateforme moderne de vente de livres jeunesse mettant en valeur la culture, les traditions et les valeurs africaines grâce à une interface élégante et intuitive.",

    tags: ["Next.js", "Tailwind CSS"],

    github: "https://github.com/brayano-ux/maison-dedition",

    demo: "https://maison-dedition.vercel.app/",

    featured: true,
  },

  {
    image: "/images/ecole.png",

    title: "Site Web d'Établissement Scolaire",

    description:
      "Site vitrine responsive développé pour une école de Melong avec une navigation fluide, un design moderne et des performances optimisées (Lighthouse 95+).",

    tags: ["Nextjs", "React", "Tailwind CSS"],

    github: "https://github.com/brayano-ux/site_ecole",

    demo: "https://site-ecole-ten.vercel.app/",

    featured: true,
  },

  {
    image: "/images/gest.png",

    title: "Gestionnaire de Commandes",

    description:
      "Application web permettant aux commerçants de gérer leurs commandes, leurs clients et le suivi des ventes à partir d'une interface simple, rapide et intuitive.",

    tags: ["HTML", "CSS", "JavaScript", "Firebase"],

    github: "",
    demo: "https://gestionnaire-flame.vercel.app/",

    featured: false,
  },

  {
    image: "/images/best.png",

    title: "Landing Page Premium",

    description:
      "Landing page moderne développée avec Next.js, mettant l'accent sur le design, les animations, le responsive design et une excellente expérience utilisateur.",

    tags: ["Angular", "Tailwind CSS", "Font Awesome"],

    github: "",

    demo: "https://lan-lemon.vercel.app/",

    featured: false,
  },
];

export const testimonials = [
  {
    quote:
      "Le résultat a dépassé nos attentes. Notre établissement dispose désormais d'un site moderne, rapide et facile à utiliser aussi bien pour les parents que pour les élèves.",

    author: "Directeur",

    role: "École de Melong",

    project: "Site Web d'Établissement",

    rating: 5,
  },

  {
    quote:
      "Brayano a parfaitement compris notre vision. Le site reflète l'identité de notre maison d'édition et met nos ouvrages en valeur avec une interface agréable.",

    author: "Fondatrice",

    role: "Édition Baobab",

    project: "Édition Baobab",

    rating: 5,
  },

  {
    quote:
      "Professionnel, réactif et force de proposition. Les échanges ont été simples et le projet a été livré dans les délais avec une excellente qualité de finition.",

    author: "Cliente",

    role: "Entreprise locale",

    project: "Site vitrine",

    rating: 5,
  },
];

export const journey = [
  {
    year: "2026",

    title: "Développeur Full-Stack",

    description:
      "Je développe des applications web modernes avec React, Next.js et TypeScript tout en renforçant mes compétences en architecture logicielle, UX et développement Full-Stack.",

    icon: "rocket" as const,
  },

  {
    year: "2024",

    title: "Premiers projets professionnels",

    description:
      "Réalisation de plusieurs applications web complètes, déploiement en production et premières collaborations avec des clients et établissements scolaires.",

    icon: "code" as const,
  },

  {
    year: "2022",

    title: "Découverte du développement web",

    description:
      "Premiers pas avec HTML, CSS et JavaScript. Cette découverte marque le début d'une passion pour la création de solutions numériques.",

    icon: "lightbulb" as const,
  },
];

export const socials = [
  {
    name: "GitHub",
    url: "https://github.com/brayano-ux",
    icon: "github" as const,
  },

  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/brayan-ulrich-38818b374",
    icon: "linkedin" as const,
  },

  {
    name: "WhatsApp",
    url: "https://wa.me/237683260520",
    icon: "whatsapp" as const,
  },

  {
    name: "Email",
    url: "mailto:brayanodev@gmail.com",
    icon: "envelope" as const,
  },
];