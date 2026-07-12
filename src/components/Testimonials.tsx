import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faStar, faComments } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { testimonials } from "@/data/portfolio";

export default function Testimonials() {
  return (
    <section id="avis" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            icon={faComments}
            label="Avis clients"
            title="Ce qu'ils disent de mon travail"
            subtitle="La confiance se mérite — voici les retours de ceux avec qui j'ai collaboré."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.author + testimonial.project} delay={index * 120}>
              <article className="glass group flex h-full flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-[var(--accent-cyan)]/30 hover:shadow-lg hover:shadow-[var(--glow-cyan)]">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="mb-4 text-2xl text-[var(--accent-violet)]/50"
                  aria-hidden="true"
                />

                <ul className="mb-4 flex gap-1" aria-label={`${testimonial.rating} sur 5`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <li key={i}>
                      <FontAwesomeIcon
                        icon={faStar}
                        className="text-sm text-[var(--accent-amber)]"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>

                <blockquote className="flex-1 text-[var(--text-muted)] leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <footer className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-bold">{testimonial.author}</p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{testimonial.role}</p>
                  <p className="mt-2 text-xs font-medium text-[var(--accent-cyan)]">
                    {testimonial.project}
                  </p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
