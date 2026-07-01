import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

type Props = {
  icon: IconDefinition;
  label: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ icon, label, title, subtitle }: Props) {
  return (
    <div className="mb-14 text-center">
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[var(--accent-cyan)]">
        <FontAwesomeIcon icon={icon} className="text-sm" />
        {label}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
