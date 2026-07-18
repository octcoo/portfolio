"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { Project } from "@/lib/data";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 300, damping: 30 });
  const springY = useSpring(my, { stiffness: 300, damping: 30 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  }

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative border-b border-border py-14 first:pt-0 last:border-b-0 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Cover image */}
        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-2 shadow-soft">
            <motion.div
              className="h-full w-full"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { scale: hovered ? 1.05 : 1 }
              }
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <Image
                src={project.cover}
                alt={`Cover image for ${project.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </motion.div>

            {/* Cursor-follow chip */}
            {!shouldReduceMotion && (
              <motion.div
                style={{ left: springX, top: springY }}
                animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.85 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink shadow-lifted"
              >
                View case study
              </motion.div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <span className="eyebrow">{String(index + 1).padStart(2, "0")} — {project.timeline}</span>

          <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.role}</p>

          <dl className="mt-6 space-y-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-subtle">Problem</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{project.problem}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-subtle">Solution</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{project.solution}</dd>
            </div>
            {/* <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-subtle">Impact</dt>
              <dd className="mt-1.5 text-sm font-medium leading-relaxed text-accent-deep">
                {project.impact}
              </dd>
            </div> */}
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
