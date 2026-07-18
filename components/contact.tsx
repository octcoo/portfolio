import { ArrowUpRight, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { Reveal } from "./reveal";
import { MagneticButton } from "./magnetic-button";
import { GradientMesh } from "./gradient-mesh";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-28 sm:py-36">
      <GradientMesh className="opacity-70" />
      <div className="container-page text-center">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-display-lg font-semibold text-ink">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-balance text-base leading-relaxed text-ink-soft">
            I&apos;m currently taking on a small number of new engagements. Reach out and I&apos;ll
            reply within a day or two.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={`mailto:${profile.email}`} variant="primary">
              <Mail className="h-4 w-4" strokeWidth={2} />
              {profile.email}
            </MagneticButton>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-8">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-1 text-sm text-muted transition-colors duration-200 ease-out hover:text-ink"
              >
                {s.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
