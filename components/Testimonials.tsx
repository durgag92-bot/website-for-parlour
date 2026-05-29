"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/data/salon";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % testimonials.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const testimonial = testimonials[active];

  return (
    <MotionSection className="bg-white py-24 dark:bg-[#1d1412]">
      <div className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Clients leave feeling relaxed, refined, and beautifully seen." />
        <div className="mx-auto mt-14 max-w-4xl rounded-[2rem] border border-blush-100 bg-pearl p-6 shadow-glow dark:border-white/10 dark:bg-white/5 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.35 }}
              className="text-center"
            >
              <Image
                src={testimonial.photo}
                alt={testimonial.name}
                width={96}
                height={96}
                className="mx-auto size-24 rounded-full border-4 border-white object-cover shadow-gold"
              />
              <div className="mt-6 flex justify-center gap-1 text-gold">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star key={index} className="size-5 fill-current" />
                ))}
              </div>
              <p className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold leading-tight">
                "{testimonial.quote}"
              </p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-blush-600">{testimonial.name}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              className="grid size-11 place-items-center rounded-full border border-gold/30 transition hover:bg-gold hover:text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => setActive((active + 1) % testimonials.length)}
              className="grid size-11 place-items-center rounded-full border border-gold/30 transition hover:bg-gold hover:text-white"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
