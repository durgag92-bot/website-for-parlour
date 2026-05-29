import { Gift } from "lucide-react";
import { offers } from "@/data/salon";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Offers() {
  return (
    <MotionSection id="offers" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Special Offers"
          title="Seasonal packages for celebrations, self-care, and bridal glow."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="relative overflow-hidden rounded-[1.5rem] bg-cocoa p-7 text-pearl shadow-gold dark:bg-white/10"
            >
              <Gift className="size-10 text-gold" />
              <p className="mt-8 inline-flex rounded-full bg-blush-500 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em]">
                {offer.discount}
              </p>
              <h3 className="mt-5 font-display text-3xl font-bold">{offer.title}</h3>
              <p className="mt-4 leading-7 text-pearl/75">{offer.details}</p>
              <a href="#booking" className="mt-8 inline-flex rounded-full bg-pearl px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cocoa">
                Claim Offer
              </a>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
