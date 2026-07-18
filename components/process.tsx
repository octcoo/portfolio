import { processSteps } from "@/lib/data";
import { Reveal, RevealGroup, RevealItem } from "./reveal";

export function Process() {
  return (
    <section id="process" className="border-t border-border bg-surface py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">How I work</span>
          <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
            A process built for clarity, not ceremony.
          </h2>
        </Reveal>

        <RevealGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <RevealItem
              key={step.index}
              className="group relative flex flex-col justify-between bg-white p-7 transition-colors duration-300 ease-out hover:bg-accent-soft/40 lg:min-h-[220px]"
            >
              <span className="font-mono text-xs text-subtle transition-colors group-hover:text-accent">
                {step.index}
              </span>
              <div className="mt-8">
                <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
