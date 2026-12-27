import { site } from "@/content/site";
import { ScrollReveal } from "./ScrollReveal";

export const Journey = () => {
  const { heading, milestones } = site.journey;

  return (
    <section className="py-20 px-6 md:px-20 max-w-5xl mx-auto w-full">
      <ScrollReveal>
        <h2 className="font-serif text-3xl md:text-4xl text-heading mb-16 text-center">{heading}</h2>
      </ScrollReveal>
      <div className="relative border-l border-border ml-4 md:ml-0 space-y-12">
        {milestones.map((item, index) => (
          <div key={index} className="relative pl-12 md:pl-20">
            <div className="absolute left-[-6.5px] top-2 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
            <ScrollReveal delay={index * 0.2}>
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                <span className="text-sm font-bold tracking-widest text-accent uppercase md:w-32 flex-shrink-0">
                  {item.label}
                </span>
                <div>
                  <h3 className="text-2xl font-serif text-heading mb-2">{item.title}</h3>
                  <p className="text-muted text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
};
