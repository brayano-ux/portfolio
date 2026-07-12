import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import { profile, socials } from "@/data/portfolio";
import { hasValidLink } from "@/lib/links";
import {
  faGithub,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

const socialIcons = {
  github: faGithub,
  linkedin: faLinkedin,
  whatsapp: faWhatsapp,
  envelope: faEnvelope,
};

export default function Contact() {
  const activeSocials = socials.filter((social) => hasValidLink(social.url));

  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faEnvelope} 
          label="Contact"
          title="Travaillons ensemble"
          subtitle="Projet freelance, opportunité ou simple question technique — je réponds sous 48h."
        />

        <div className="card rounded-xl p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[var(--text-muted)] leading-relaxed">
                Vous avez un site à refondre, une application à développer ou une équipe qui
                cherche un développeur junior motivé ? Envoyez-moi un message avec le contexte
                du projet.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="btn-primary mt-6 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                {profile.email}
              </a>
            </div>

            {activeSocials.length > 0 && (
              <div>
                <h3 className="mb-4 text-sm font-medium text-[var(--text-muted)]">Liens</h3>
                <ul className="space-y-2">
                  {activeSocials.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-white"
                      >
                        <FontAwesomeIcon
                          icon={socialIcons[social.icon]}
                          className="w-4 text-[var(--accent)]"
                        />
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
