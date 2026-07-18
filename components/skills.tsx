import { skills } from "@/lib/data";
import { Reveal, RevealGroup, RevealItem } from "./reveal";

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <span className="eyebrow">{title}</span>
      <RevealGroup className="mt-5 flex flex-wrap gap-2.5" stagger={0.03}>
        {items.map((item) => (
          <RevealItem key={item} y={8}>
            <span className="inline-block rounded-full border border-border bg-white px-4 py-2 text-sm text-ink-soft transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink hover:shadow-soft">
              {item}
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Capabilities</span>
          <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
            Skills &amp; tools.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-2">
          <SkillGroup title="Design" items={skills.design} />
          <SkillGroup title="Tools" items={skills.tools} />
        </div>
      </div>
    </section>
  );
}
