import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faEnvelope,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import { profile, socials } from "@/data/portfolio";
import {
  faGithub,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const socialIcons = {
  github: faGithub,
  linkedin: faLinkedin,
  twitter: faTwitter,
  envelope: faEnvelope,
};

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faPaperPlane}
          label="Contact"
          title="Construisons quelque chose d'extraordinaire"
          subtitle="Tu as un projet, une opportunité ou juste envie d'échanger ? Écris-moi."
        />

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-surface)] p-8 md:p-12">
          <div className="absolute inset-0 shimmer-border opacity-20" style={{ height: 2 }} />
          <div className="relative grid gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 text-[var(--accent-cyan)]">
                <FontAwesomeIcon icon={faHandshake} className="text-2xl" />
                <span className="font-semibold">Prêt à collaborer</span>
              </div>
              <p className="text-lg text-[var(--text-muted)]">
                À 20 ans, je sais que les grandes opportunités ne viennent pas en attendant.
                Elles viennent en créant, en apprenant, en contactant les bonnes personnes.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] px-8 py-4 text-lg font-bold text-[var(--bg-deep)] transition-transform hover:scale-[1.02]"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                {profile.email}
              </a>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="mb-4 font-bold">Retrouve-moi en ligne</h3>
              <ul className="space-y-3">
                {socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-[var(--text-muted)] transition-all hover:border-[var(--accent-cyan)]/30 hover:text-white"
                    >
                      <FontAwesomeIcon
                        icon={socialIcons[social.icon]}
                        className="w-5 text-[var(--accent-cyan)]"
                      />
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
