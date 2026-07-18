"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Dribbble } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { MagneticButton } from "./magnetic-button";
import { GradientMesh } from "./gradient-mesh";

const socialIcons: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Dribbble: Dribbble,
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      <div className="container-page grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="eyebrow">{profile.availability}</span>
          </div>

          <h1 className="text-balance font-display text-display-xl font-semibold text-ink">
            {profile.headline}
          </h1>

          <p className="mt-7 max-w-[52ch] text-balance text-lg leading-relaxed text-ink-soft sm:text-xl">
            {profile.subhead}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#work" variant="primary">
              View projects
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </MagneticButton>
            <MagneticButton href={profile.resumeUrl} variant="secondary">
              Download resume
            </MagneticButton>
          </div>

          <div className="mt-14 flex items-center gap-5 border-t border-border pt-7">
            <span className="eyebrow">Find me on</span>
            <div className="flex items-center gap-1">
              {socials.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="rounded-full p-2.5 text-muted transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-surface-2 hover:text-ink"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} /> : s.label}
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: portrait with signature aura + floating badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px]">
            <GradientMesh />

            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-lifted">
              <Image
                src={profile.portraitUrl}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover grayscale-[8%]"
              />
            </div>

            {/* Floating badge: years of experience */}
            <motion.div
              initial={{ opacity: 0, y: 10, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
              whileHover={shouldReduceMotion ? undefined : { rotate: 0, y: -4 }}
              className="absolute -left-8 top-8 rounded-2xl border border-border/70 bg-white/90 px-4 py-3 shadow-soft backdrop-blur-md sm:-left-12"
            >
              <p className="font-display text-2xl font-semibold leading-none text-ink">
                {profile.yearsExperience}+
              </p>
              <p className="mt-1 text-[11px] text-muted">years experience</p>
            </motion.div>

            {/* Floating badge: role */}
            <motion.div
              initial={{ opacity: 0, y: 10, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 3 }}
              transition={{ duration: 0.6, delay: 0.75, ease: [0.23, 1, 0.32, 1] }}
              whileHover={shouldReduceMotion ? undefined : { rotate: 0, y: -4 }}
              className="absolute -right-6 bottom-10 rounded-2xl border border-border/70 bg-white/90 px-4 py-3 shadow-soft backdrop-blur-md sm:-right-10"
            >
              <p className="text-sm font-medium text-ink">{profile.role}</p>
              <p className="mt-0.5 text-[11px] text-muted">{profile.location}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="mx-auto mt-20 hidden w-fit items-center gap-2 text-muted transition-colors hover:text-ink sm:flex"
        aria-label="Scroll to about section"
      >
        <span className="eyebrow">Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.75} />
      </motion.a>
    </section>
  );
}
