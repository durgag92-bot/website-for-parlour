import { Sparkles } from "lucide-react";
import { navLinks, socialLinks } from "@/data/salon";

export function Footer() {
  return (
    <footer className="bg-cocoa py-14 text-pearl dark:bg-black">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-white/10 text-gold">
              <Sparkles className="size-5" />
            </span>
            <span>
              <span className="block font-display text-2xl font-bold leading-5">Glow & Grace</span>
              <span className="text-xs uppercase tracking-[0.3em] text-pearl/55">Beauty Salon</span>
            </span>
          </div>
          <p className="mt-5 max-w-md leading-7 text-pearl/70">
            Elegant beauty care, hair styling, bridal makeup, skin treatments, and luxury spa rituals for radiant confidence.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-pearl/75 transition hover:text-gold">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-gold">Newsletter</h3>
          <form className="mt-5 flex gap-2">
            <input
              aria-label="Newsletter email"
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-pearl/45 focus:border-gold"
            />
            <button className="rounded-full bg-gold px-5 py-3 text-sm font-bold text-cocoa">Join</button>
          </form>
          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid size-10 place-items-center rounded-full bg-white/10 text-pearl transition hover:bg-gold hover:text-cocoa"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-12 border-t border-white/10 pt-6 text-sm text-pearl/55">
        Copyright (c) 2026 Glow & Grace Beauty Salon. All rights reserved.
      </div>
    </footer>
  );
}
