import Image from "next/image";
import { BookingForm } from "./BookingForm";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Booking() {
  return (
    <MotionSection id="booking" className="bg-white py-24 dark:bg-[#1d1412]">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative hidden lg:block">
          <div className="absolute -inset-5 rounded-[2rem] bg-champagne dark:bg-white/5" />
          <Image
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1100&q=85"
            alt="Luxury salon appointment room"
            width={900}
            height={1100}
            className="relative aspect-[4/5] rounded-[2rem] object-cover shadow-glow"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Online Booking"
            title="Reserve a calm, beautiful appointment."
            description="Share your preferred service, date, and time. Our front desk team will confirm availability and prepare your personalized appointment."
            align="left"
          />
          <div className="mt-8">
            <BookingForm />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
