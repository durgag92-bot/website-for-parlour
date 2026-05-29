import Image from "next/image";
import { gallery, instagramPosts } from "@/data/salon";
import { MotionSection } from "./ui/MotionSection";
import { SectionHeading } from "./ui/SectionHeading";

export function Gallery() {
  return (
    <MotionSection id="gallery" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Gallery"
          title="Before, after, and every polished detail in between."
          description="A glimpse into bridal transformations, makeup portfolio finishes, hair styling, and glow-focused skin care."
        />
        <div className="masonry mt-14">
          {gallery.map((item, index) => (
            <figure key={item.title} className="masonry-item group relative overflow-hidden rounded-[1.5rem] shadow-sm">
              <Image
                src={item.image}
                alt={item.title}
                width={900}
                height={index % 2 === 0 ? 1100 : 760}
                className="w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/82 p-4 backdrop-blur dark:bg-cocoa/75">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{item.tag}</p>
                <p className="mt-1 font-display text-xl font-bold">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-kicker">Instagram Feed</p>
              <h3 className="mt-2 font-display text-3xl font-bold md:text-4xl">@glowgracesalon</h3>
            </div>
            <a className="text-sm font-bold uppercase tracking-[0.2em] text-blush-600" href="https://instagram.com">
              Follow Our Work
            </a>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-6">
            {instagramPosts.map((post, index) => (
              <Image
                key={post}
                src={post}
                alt={`Instagram salon portfolio post ${index + 1}`}
                width={400}
                height={400}
                className="aspect-square rounded-2xl object-cover shadow-sm transition hover:-translate-y-1 hover:shadow-glow"
              />
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
