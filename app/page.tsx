import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { Experts } from "@/components/Experts";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Offers } from "@/components/Offers";
import { Services } from "@/components/Services";
import { SiteChrome } from "@/components/SiteChrome";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <SiteChrome />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Experts />
        <Testimonials />
        <Booking />
        <Offers />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
