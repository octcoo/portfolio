"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "./reveal";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  function go(delta: number) {
    setDirection(delta);
    setIndex((prev) => (prev + delta + testimonials.length) % testimonials.length);
  }

  const current = testimonials[index];

  return (
    <section id="testimonials" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Testimonials</span>
            <h2 className="mt-4 text-balance font-display text-display-md font-semibold text-ink">
              Kind words from collaborators.
            </h2>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="rounded-full border border-border p-3 text-ink-soft transition-all duration-200 ease-out hover:border-accent/40 hover:bg-accent-soft hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="rounded-full border border-border p-3 text-ink-soft transition-all duration-200 ease-out hover:border-accent/40 hover:bg-accent-soft hover:text-accent"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </Reveal>

        <div className="relative mt-14 overflow-hidden rounded-3xl border border-border bg-surface px-6 py-12 sm:px-14 sm:py-16">
          <Quote className="h-8 w-8 text-accent/30" strokeWidth={1.5} />

          <div className="relative mt-6 min-h-[180px] sm:min-h-[140px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className="max-w-9xl text-balance font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full bg-surface-2">
                    <Image
                      src={current.avatar}
                      alt={current.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">{current.name}</p>
                    <p className="text-xs text-muted">{current.title}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center gap-2 sm:hidden">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="rounded-full border border-border p-2.5 text-ink-soft"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="rounded-full border border-border p-2.5 text-ink-soft"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <div className="mt-10 flex gap-1.5">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ease-out ${
                  i === index ? "w-8 bg-accent" : "w-3 bg-border-strong"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
