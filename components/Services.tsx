import Image from "next/image";
import { services } from "@/data/salon";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Services() {
  return (
    <MotionSection id="services" className="bg-white py-24 dark:bg-[#1d1412]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Services"
          title="Premium care for hair, skin, makeup, and everyday beauty."
          description="Choose from expert-led services designed for comfort, lasting results, and a polished salon finish."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group overflow-hidden rounded-[1.5rem] border border-blush-100 bg-pearl shadow-sm transition hover:-translate-y-2 hover:shadow-glow dark:border-white/10 dark:bg-white/5"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-full bg-white/90 text-gold shadow-sm">
                    <Icon className="size-5" />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold">{service.title}</h3>
                    <span className="shrink-0 rounded-full bg-champagne px-3 py-1 text-xs font-bold text-cocoa">
                      {service.price}
                    </span>
                  </div>
                  <p className="mt-3 min-h-20 text-sm leading-7 text-cocoa/65 dark:text-pearl/65">{service.description}</p>
                  <a
                    href="#booking"
                    className="mt-5 inline-flex w-full justify-center rounded-full border border-gold/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cocoa transition hover:bg-cocoa hover:text-pearl dark:text-pearl"
                  >
                    Book Now
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
