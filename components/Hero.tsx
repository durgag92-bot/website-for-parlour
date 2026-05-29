"use client";

import { motion } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(79,53,44,.72), rgba(79,53,44,.32), rgba(255,250,245,.08)), url('https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=2200&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-pearl via-transparent to-transparent dark:from-[#17100e]" />
      <div className="section-shell relative flex min-h-[calc(100vh-5rem)] items-center py-20">
        <motion.div
          className="max-w-3xl text-pearl"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] backdrop-blur">
            <Sparkles className="size-4 text-gold" />
            Luxury Beauty Parlour
          </p>
          <h1 className="mt-7 font-display text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl">
            Enhance Your Natural Beauty
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-pearl/90 md:text-xl">
            Professional Beauty Care, Hair Styling & Skin Treatments
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blush-500 px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-glow transition hover:-translate-y-1 hover:bg-blush-600"
            >
              <CalendarDays className="size-5" />
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/45 bg-white/15 px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/25"
            >
              View Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
