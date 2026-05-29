import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

const details = [
  { icon: MapPin, label: "Address", value: "18 Rose Avenue, Beverly Hills, CA 90210" },
  { icon: Phone, label: "Phone", value: "+1 (555) 019-2026" },
  { icon: Mail, label: "Email", value: "hello@glowgracesalon.com" },
  { icon: Clock, label: "Business Hours", value: "Mon-Sat: 9:00 AM - 8:00 PM, Sun: 10:00 AM - 5:00 PM" }
];

export function Contact() {
  return (
    <MotionSection id="contact" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Visit Glow & Grace Beauty Salon."
          description="Book your next treatment, ask about bridal packages, or message us for personalized recommendations."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div className="grid gap-4">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4 rounded-[1.25rem] border border-blush-100 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-champagne text-gold dark:bg-white/10">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{label}</p>
                  <p className="mt-1 leading-7 text-cocoa/75 dark:text-pearl/75">{value}</p>
                </div>
              </div>
            ))}
            <a
              href="https://wa.me/15550192026"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-lg transition hover:-translate-y-1"
            >
              <MessageCircle className="size-5" />
              WhatsApp Button
            </a>
          </div>
          <div className="min-h-[420px] overflow-hidden rounded-[1.5rem] border border-blush-100 shadow-glow dark:border-white/10">
            <iframe
              title="Glow & Grace Beauty Salon location map"
              src="https://www.google.com/maps?q=Beverly%20Hills%20CA&output=embed"
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
