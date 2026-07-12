import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faArrowUpRightFromSquare,
  faCodeBranch,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/portfolio";
import { hasValidLink, resolveImagePath } from "@/lib/links";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

type ProjectThumbProps = {
  src?: string;
  alt: string;
  fallbackIcon: IconDefinition;
  ratio?: string;
};

function ProjectThumb({ src, alt, fallbackIcon, ratio = "aspect-[16/9]" }: ProjectThumbProps) {
  const imageSrc = resolveImagePath(src);

  return (
    <div className={`relative w-full ${ratio} overflow-hidden`}>
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--accent-violet)]/15 via-[var(--accent-cyan)]/10 to-transparent">
          <FontAwesomeIcon
            icon={fallbackIcon}
            className="text-3xl text-[var(--text-muted)]/60"
          />
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projets" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faFolderOpen}
          label="Projets"
          title="Ce que je construis"
          subtitle="Des projets concrets qui prouvent que la motivation se transforme en résultats."
        />

        <div className="mb-10 grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <article
              key={project.title}
              className="glass group relative overflow-hidden rounded-3xl transition-all hover:border-[var(--accent-violet)]/40 hover:shadow-xl hover:shadow-[var(--glow-violet)]"
            >
              <div className="pointer-events-none absolute right-0 top-0 z-10 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-[var(--accent-violet)]/10 blur-2xl transition-opacity group-hover:opacity-100" />

              <ProjectThumb
                src={project.image}
                alt={project.title}
                fallbackIcon={faFolderOpen}
              />

              <div className="relative p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-amber)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent-amber)]">
                    <FontAwesomeIcon icon={faStar} className="text-[10px]" />
                    Projet phare
                  </span>
                  <div className="flex gap-2">
                    {hasValidLink(project.github) && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                        aria-label={`Code source de ${project.title} sur GitHub`}
                      >
                        <FontAwesomeIcon icon={faGithub} />
                      </a>
                    )}

                    {hasValidLink(project.demo) && (
                      <a
                        href={project.demo!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                        aria-label={`Démo live de ${project.title}`}
                      >
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="mt-3 text-[var(--text-muted)]">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-[var(--accent-cyan)]/10 px-2.5 py-1 text-xs font-medium text-[var(--accent-cyan)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {others.map((project) => (
            <article
              key={project.title}
              className="glass group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-[var(--accent-cyan)]/30"
            >
              <ProjectThumb
                src={project.image}
                alt={project.title}
                fallbackIcon={faCodeBranch}
                ratio="aspect-[16/10]"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="font-bold">{project.title}</h3>
                  <div className="flex shrink-0 gap-2">
                    {hasValidLink(project.github) && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                        aria-label={`Code source de ${project.title} sur GitHub`}
                      >
                        <FontAwesomeIcon icon={faGithub} />
                      </a>
                    )}
                    {hasValidLink(project.demo) && (
                      <a
                        href={project.demo!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                        aria-label={`Démo live de ${project.title}`}
                      >
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="flex-1 text-sm text-[var(--text-muted)]">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-white/10 px-2 py-0.5 text-xs text-[var(--text-muted)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
