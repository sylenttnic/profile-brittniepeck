import Image from "next/image";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { ScrollReveal } from "./ScrollReveal";

export const Biography = () => {
  const { heading, paragraphs, photo, photoAlt } = site.biography;

  return (
    <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 order-2 lg:order-1">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-heading mb-6">{heading}</h2>
          </ScrollReveal>
          {paragraphs.map((paragraph, index) => (
            <ScrollReveal key={index} delay={0.2 + index * 0.1}>
              <p className="text-lg md:text-xl leading-relaxed">{paragraph}</p>
            </ScrollReveal>
          ))}
        </div>

        <div className="order-1 lg:order-2">
          <ScrollReveal>
            <div className="relative w-full aspect-square lg:aspect-[4/5] overflow-hidden rounded-3xl bg-control">
              <Image
                src={asset(photo)}
                alt={photoAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
