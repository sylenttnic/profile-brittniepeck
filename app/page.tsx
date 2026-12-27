import { Biography } from "@/components/Biography";
import { Capabilities } from "@/components/Capabilities";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <main className="flex flex-col">
        <Hero />
        {site.biography.enabled && <Biography />}
        {site.journey.enabled && <Journey />}
        {site.capabilities.enabled && <Capabilities />}
      </main>
      <ContactFooter />
    </>
  );
}
