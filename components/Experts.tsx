import Image from "next/image";
import { experts } from "@/data/salon";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Experts() {
  return (
    <MotionSection id="experts" className="bg-pearl py-24 dark:bg-[#17100e]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Our Experts"
          title="Professional beauticians with a gentle, detail-first approach."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {experts.map((expert) => (
            <article key={expert.name} className="group overflow-hidden rounded-[1.5rem] bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-glow dark:bg-white/5">
              <div className="relative h-96 overflow-hidden">
                <Image
                  src={expert.photo}
                  alt={expert.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-bold">{expert.name}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-gold">{expert.position}</p>
                <p className="mt-4 text-cocoa/65 dark:text-pearl/65">{expert.experience}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
