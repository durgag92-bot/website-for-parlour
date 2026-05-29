"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { navLinks } from "@/data/salon";
import { AppointmentModal } from "./AppointmentModal";

export function SiteChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-pearl/80 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-[#17100e]/80">
        <nav className="section-shell flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-3" aria-label="Glow and Grace Beauty Salon home">
            <span className="grid size-11 place-items-center rounded-full bg-blush-100 text-gold dark:bg-white/10">
              <Sparkles className="size-5" />
            </span>
            <span>
              <span className="block font-display text-2xl font-bold leading-5">Glow & Grace</span>
              <span className="text-xs uppercase tracking-[0.3em] text-cocoa/55 dark:text-pearl/55">Beauty Salon</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-cocoa/75 transition hover:text-blush-600 dark:text-pearl/75">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle dark mode"
              onClick={() => setDark((value) => !value)}
              className="grid size-11 place-items-center rounded-full border border-blush-100 bg-white/70 text-cocoa transition hover:border-gold hover:text-gold dark:border-white/10 dark:bg-white/10 dark:text-pearl"
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="hidden rounded-full bg-cocoa px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-pearl shadow-gold transition hover:-translate-y-0.5 hover:bg-blush-600 sm:inline-flex"
            >
              Book Appointment
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
              className="grid size-11 place-items-center rounded-full bg-blush-100 text-cocoa lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] bg-cocoa/50 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setMenuOpen(false)}
        >
          <motion.div
            className="ml-auto h-full w-80 max-w-[86vw] bg-pearl p-6 shadow-2xl dark:bg-[#211715]"
            initial={{ x: 120 }}
            animate={{ x: 0 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl font-bold">Menu</span>
              <button aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>
                <X className="size-7" />
              </button>
            </div>
            <div className="mt-10 grid gap-5">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="text-lg font-medium">
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setModalOpen(true);
                }}
                className="mt-4 rounded-full bg-cocoa px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-pearl"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}

      <AppointmentModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
