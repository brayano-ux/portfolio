import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRoute,
  faRocket,
  faCode,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./SectionHeading";
import { journey } from "@/data/portfolio";

const journeyIcons = {
  rocket: faRocket,
  code: faCode,
  lightbulb: faLightbulb,
};

export default function Journey() {
  return (
    <section id="parcours" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          icon={faRoute}
          label="Parcours"
          title="Mon histoire en code"
          subtitle="20 ans sur Terre. Quelques années à transformer des idées en logiciels."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent-cyan)] via-[var(--accent-violet)] to-transparent sm:left-1/2 sm:-translate-x-px" />

          <div className="space-y-12">
            {journey.map((item, index) => (
              <div
                key={item.year + item.title}
                className={`relative flex flex-col gap-6 sm:flex-row sm:items-center ${
                  index % 2 === 0 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden flex-1 sm:block" />

                <div className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg-deep)] text-[var(--accent-cyan)] shadow-lg shadow-[var(--glow-cyan)] sm:left-1/2">
                  <FontAwesomeIcon icon={journeyIcons[item.icon]} />
                </div>

                <div
                  className={`glass ml-16 flex-1 rounded-2xl p-6 sm:ml-0 sm:max-w-md ${
                    index % 2 === 0 ? "sm:mr-auto sm:pr-12" : "sm:ml-auto sm:pl-12"
                  }`}
                >
                  <span className="text-sm font-bold text-[var(--accent-cyan)]">
                    {item.year}
                  </span>
                  <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="hidden flex-1 sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
