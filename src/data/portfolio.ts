export const profile = {
  name: "Brayano",
  age: 20,
  role: "Développeur Full-Stack",
  location: "Cameroun",
  email: "brayanodev@gmail.com",
  tagline: "20 ans. Une obsession : construire l'avenir, ligne par ligne.",
  bio: "Je code depuis que j'ai découvert qu'on pouvait transformer une idée en produit réel. À 20 ans, je ne cherche pas la facilité — je cherche l'impact. Chaque projet est une preuve que la motivation bat l'expérience quand on refuse d'abandonner.",
  quote:
    "« Le meilleur moment pour planter un arbre, c'était il y a 20 ans. Le deuxième meilleur moment, c'est maintenant. » — Et pour coder ? C'était hier. Aujourd'hui, c'est maintenant.",
  availability: "Ouvert aux opportunités & collaborations",
  cvUrl: "#",
};

export const stats = [
  { value: "20", label: "Ans", suffix: "" },
  { value: "10+", label: "Projets", suffix: "" },
  { value: "2+", label: "Années de code", suffix: "" },
  { value: "∞", label: "Motivation", suffix: "" },
];

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  {
    category: "Frontend",
    icon: "display" as const,
    items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS/JS","REACT NATIVE"],
  },
  {
    category: "Backend",
    icon: "server" as const,
    items: ["PHP", "PYTHON", "SQL", "JAVA"],
  },
  {
    category: "Outils & DevOps",
    icon: "wrench" as const,
    items: ["Git", "GitHub", "Vercel"],
  },
  {
    category: "Soft Skills",
    icon: "brain" as const,
    items: ["Autonomie", "Curiosité", "Résilience", "Apprentissage rapide", "Esprit d'équipe"],
  },
];

export const projects = [
  {
    image:"WhatsApp Image 2026-02-22 at 00.58.24.jpeg",
    title: "Edition Baobab",
    description:
      "Site de vente des livres pour enfants africain , reflectant la culture et le savoir vivre.",
    tags: ["Next.js"],
    github: "https://github.com/brayano-ux/maison-dedition",
    demo: "https://maison-dedition.vercel.app/",
    featured: true,
  },
  {
    title: "Site Pour une Ecole",
    description:
      "Site  web responsive orientée UX, animations fluides et performance Lighthouse 95+ , representant la vitrine d'une ecole de melong.",
    tags: ["React", "Tailwind"],
    github: "https://github.com/brayano-ux/site_ecole",
    demo: "https://site-ecole-ten.vercel.app/",
    featured: true,
  },
  {
    title: "Petits Jobs Express",
    description:
      "Application web permettant a toutes personnes de trouver des petits jobs locaux.",
    tags: ["HTML/CSS/JS", "Firebase"],
    github: "https://github.com",
    demo: null,
    featured: false,
  },
  {
    title: "Portfolio Personnel",
    description:
      "Ce site — dark mode, Font Awesome, design inspirant. Parce que la première impression compte.",
    tags: ["Next.js", "Tailwind", "Font Awesome"],
    github: "https://github.com",
    demo: null,
    featured: false,
  },
];

export const journey = [
  {
    year: "2026",
    title: "Aujourd'hui — Full-Stack en construction",
    description:
      "Je consolide ma stack moderne (Next.js, TypeScript) et je cherche des projets qui me poussent hors de ma zone de confort.",
    icon: "rocket" as const,
  },
  {
    year: "2024",
    title: "Premiers projets sérieux",
    description:
      "Passage du tutoriel au produit : apps complètes, déploiements, premiers retours utilisateurs.",
    icon: "code" as const,
  },
  {
    year: "2022",
    title: "La révélation du code",
    description:
      "Découverte du développement web. Première ligne de HTML — et la certitude que c'était mon terrain de jeu.",
    icon: "lightbulb" as const,
  },
];

export const socials = [
  { name: "GitHub", url: "https://github.com", icon: "github" as const },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" as const },
  { name: "Twitter", url: "https://twitter.com", icon: "twitter" as const },
  { name: "Email", url: "mailto:brayanodev@gmail.com", icon: "envelope" as const },
];
