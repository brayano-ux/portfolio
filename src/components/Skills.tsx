import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faBrain,
  faDisplay,
  faServer,
  faWrench,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/portfolio";

const categoryIcons: Record<string, IconDefinition> = {
  display: faDisplay,
  server: faServer,
  wrench: faWrench,
  brain: faBrain,
};

export default function Skills() {
  return (
    <section id="competences" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faLayerGroup}
          label="Compétences"
          title="Ma stack & mon mindset"
          subtitle="Les technos que je maîtrise — et les qualités qui font la différence."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => {
            const icon = categoryIcons[group.icon] ?? faLayerGroup;

            return (
              <div
                key={group.category}
                className="glass group rounded-2xl p-6 transition-all hover:border-[var(--accent-cyan)]/30 hover:shadow-lg hover:shadow-[var(--glow-cyan)]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-cyan)]/20 to-[var(--accent-violet)]/20 text-[var(--accent-cyan)] transition-colors group-hover:from-[var(--accent-cyan)] group-hover:to-[var(--accent-violet)] group-hover:text-[var(--bg-deep)]">
                    <FontAwesomeIcon icon={icon} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold">{group.category}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)]/40 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}