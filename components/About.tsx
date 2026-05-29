import Image from "next/image";
import { Award, HeartHandshake, ShieldCheck } from "lucide-react";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "18k+", label: "Happy Clients" },
  { value: "25+", label: "Beauty Certifications" }
];

export function About() {
  return (
    <MotionSection id="about" className="py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_.9fr]">
        <div>
          <SectionHeading
            eyebrow="About Us"
            title="A calm, premium salon experience shaped around you."
            description="Glow & Grace Beauty Salon blends expert technique with warm, attentive care. Our professional beauticians create personalized hair, makeup, skin, and spa services that help every client feel composed, confident, and radiant."
            align="left"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-blush-100 bg-white/70 p-5 dark:border-white/10 dark:bg-white/10">
                <p className="font-display text-4xl font-bold text-blush-600 dark:text-blush-200">{stat.value}</p>
                <p className="mt-2 text-sm text-cocoa/65 dark:text-pearl/65">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: Award, text: "Advanced, certified techniques" },
              { icon: ShieldCheck, text: "Hygienic, premium products" },
              { icon: HeartHandshake, text: "Customer-focused consultations" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm font-semibold text-cocoa/75 dark:text-pearl/75">
                <span className="grid size-10 place-items-center rounded-full bg-champagne text-gold dark:bg-white/10">
                  <Icon className="size-5" />
                </span>
                {text}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-champagne/70 dark:bg-white/5" />
          <Image
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1100&q=85"
            alt="Professional beautician preparing salon treatment"
            width={900}
            height={1100}
            className="relative aspect-[4/5] rounded-[2rem] object-cover shadow-glow"
          />
        </div>
      </div>
    </MotionSection>
  );
}
