import { aboutStats, expertise, profile } from "@/lib/data";
import { Reveal, RevealGroup, RevealItem } from "./reveal";

export function About() {
  return (
    <section id="about" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">About</span>
              <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
                A designer who ships, not just sketches.
              </h2>
              <p className="mt-6 max-w-prose text-base leading-relaxed text-ink-soft">
                I&apos;m {profile.name}, a product designer based in {profile.location}. Over the
                past {profile.yearsExperience} years I&apos;ve worked across fintech, health, and
                B2B SaaS, always sitting close to engineering so nothing gets lost between the
                design file and production.
              </p>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-soft">
                I care most about the details no one notices — the ones that quietly decide
                whether a product feels trustworthy or not.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {aboutStats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <p className="font-display text-3xl font-semibold text-ink">{stat.value}</p>
                  <p className="mt-1.5 text-xs leading-snug text-muted">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <RevealGroup className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {expertise.map((item) => (
                <RevealItem
                  key={item.title}
                  className="group bg-white p-7 transition-colors duration-300 ease-out hover:bg-accent-soft/40"
                >
                  <h3 className="font-display text-[15px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
