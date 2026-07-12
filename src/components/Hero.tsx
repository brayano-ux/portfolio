import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faDownload,
  faRocket,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

import { profile, stats, socials } from "@/data/portfolio";
import { hasValidLink } from "@/lib/links";

const socialIcons: Record<
  "github" | "linkedin" | "whatsapp" | "envelope",
  IconDefinition
> = {
  github: faGithub,
  linkedin: faLinkedin,
  whatsapp: faWhatsapp,
  envelope: faEnvelope,
};

export default function Hero() {
  const activeSocials = socials.filter((social) => hasValidLink(social.url));

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-cyan)]/30 bg-[var(--accent-cyan)]/10 px-4 py-2 text-sm text-[var(--accent-cyan)]">
          <FontAwesomeIcon icon={faRocket} className="animate-pulse" />
          <span>{profile.availability}</span>
        </div>

        <h1 className="animate-fade-up animate-delay-1 max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Salut, je suis{" "}
          <span className="gradient-text">{profile.name}</span>
          <span className="text-[var(--text-muted)]">.</span>
        </h1>

        <p className="animate-fade-up animate-delay-2 mt-6 max-w-2xl text-xl text-[var(--text-muted)] sm:text-2xl">
          {profile.role}. {profile.tagline}
        </p>

        <div className="animate-fade-up animate-delay-3 mt-10 flex flex-wrap gap-4">
          <a
            href="#projets"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] px-8 py-4 text-base font-bold text-[var(--bg-deep)] shadow-lg shadow-[var(--glow-cyan)] transition-transform hover:scale-[1.02]"
          >
            <FontAwesomeIcon icon={faRocket} />
            Voir mes projets
          </a>

          {hasValidLink(profile.cvUrl) && (
            <a
              href={profile.cvUrl}
              download
              className="glass inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-colors hover:border-[var(--accent-cyan)]/50"
            >
              <FontAwesomeIcon icon={faDownload} />
              Télécharger mon CV
            </a>
          )}
        </div>

        <div className="animate-fade-up animate-delay-4 mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass glow-ring rounded-2xl p-5 text-center transition-transform hover:-translate-y-1"
            >
              <div className="text-3xl font-extrabold sm:text-4xl">
                {stat.value}
                {stat.suffix}
              </div>
              <div className="mt-1 text-sm text-[var(--text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {activeSocials.length > 0 && (
          <div className="animate-fade-up animate-delay-4 mt-12 flex gap-4">
            {activeSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex h-12 w-12 items-center justify-center rounded-xl text-[var(--text-muted)] transition-all hover:scale-110 hover:text-[var(--accent-cyan)]"
                aria-label={social.name}
              >
                <FontAwesomeIcon
                  icon={socialIcons[social.icon]}
                  className="text-lg"
                />
              </a>
            ))}
          </div>
        )}
      </div>

      <a
        href="#apropos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)]"
        aria-label="Défiler vers le bas"
      >
        <FontAwesomeIcon
          icon={faArrowDown}
          className="animate-bounce text-xl"
        />
      </a>
    </section>
  );
}