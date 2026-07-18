import { projects } from "@/lib/data";
import { Reveal } from "./reveal";
import { ProjectCard } from "./project-card";

export function Work() {
  return (
    <section id="work" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Selected work</span>
          <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
            A few projects I&apos;m proud of.
          </h2>
        </Reveal>

        <div className="mt-16">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
