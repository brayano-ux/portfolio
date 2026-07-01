import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/portfolio";

const highlights = [
  { title: "Vision", text: "Créer des produits utiles, pas juste du code." },
  { title: "Méthode", text: "Apprendre vite, itérer souvent, livrer toujours." },
  { title: "Objectif", text: "Rejoindre une équipe qui pousse les limites." },
  { title: "État d'esprit", text: "Chaque bug est une leçon. Chaque échec, un tremplin." },
] as const;

export default function About() {
  return (
    <section id="apropos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faUser}
          label="À propos"
          title="La motivation, mon superpouvoir"
          subtitle="À 20 ans, l'expérience s'apprend. La détermination, elle, se choisit."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="glass glow-ring relative overflow-hidden rounded-3xl p-8 lg:col-span-2">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--accent-violet)]/20 blur-2xl" />

            <div className="relative">
              <Image
                src="/images/brayan-profile.png"
                alt="Portrait de Nzomo Kameni Brayan Ulrich, développeur freelance"
                width={600}
                height={600}
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-3">
            <p className="text-lg leading-relaxed text-[var(--text-muted)]">{profile.bio}</p>

            <blockquote className="glass relative rounded-2xl border-l-4 border-[var(--accent-violet)] p-6 pl-8 italic text-[var(--text-muted)]">
              <FontAwesomeIcon
                icon={faQuoteLeft}
                aria-hidden="true"
                className="absolute left-3 top-4 text-[var(--accent-violet)]/40"
              />
              {profile.quote}
            </blockquote>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="glass rounded-xl p-5 transition-transform hover:-translate-y-0.5"
                >
                  <h4 className="font-bold text-[var(--accent-cyan)]">{item.title}</h4>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}