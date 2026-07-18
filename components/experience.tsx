import { experience } from "@/lib/data";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border bg-surface py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Experience</span>
          <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
            Where I&apos;ve worked.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-0">
          {experience.map((item, i) => (
            <Reveal key={item.company} delay={i * 0.06}>
              <div className="grid grid-cols-1 gap-4 border-t border-border py-10 first:border-t-0 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-3">
                  <p className="font-display text-lg font-semibold text-ink">{item.company}</p>
                  <p className="mt-1 text-sm text-muted">{item.position}</p>
                  <p className="mt-3 font-mono text-xs text-subtle">{item.years}</p>
                </div>

                <div className="sm:col-span-9 sm:grid sm:grid-cols-1 sm:gap-9">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-subtle">
                      Responsibilities
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* <div className="mt-6 sm:mt-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-subtle">
                      Achievements
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.responsibilities.map((a) => (
                        <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div> */}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
