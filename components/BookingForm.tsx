"use client";

import { Send } from "lucide-react";
import { services } from "@/data/salon";

const inputClass =
  "w-full rounded-2xl border border-blush-100 bg-white/80 px-4 py-3 text-sm text-cocoa outline-none transition placeholder:text-cocoa/40 focus:border-gold focus:ring-4 focus:ring-gold/15 dark:border-white/10 dark:bg-white/10 dark:text-pearl";

export function BookingForm({ compact = false }: { compact?: boolean }) {
  return (
    <form className={compact ? "grid gap-4" : "glass-panel grid gap-4 rounded-[2rem] p-5 sm:p-8"}>
      <div className="grid gap-4 md:grid-cols-2">
        <input className={inputClass} placeholder="Name" aria-label="Name" required />
        <input className={inputClass} placeholder="Phone Number" aria-label="Phone Number" required />
        <input className={inputClass} placeholder="Email" type="email" aria-label="Email" required />
        <select className={inputClass} aria-label="Service Selection" defaultValue="">
          <option value="" disabled>
            Service Selection
          </option>
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
        <input className={inputClass} type="date" aria-label="Preferred Date" />
        <input className={inputClass} type="time" aria-label="Preferred Time" />
      </div>
      <textarea className={`${inputClass} min-h-32 resize-none`} placeholder="Message" aria-label="Message" />
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-pearl shadow-gold transition hover:-translate-y-0.5 hover:bg-blush-600 dark:bg-gold dark:text-cocoa"
      >
        <Send className="size-4" />
        Submit
      </button>
    </form>
  );
}
