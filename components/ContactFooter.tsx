import { Linkedin, Mail } from "lucide-react";
import { site } from "@/content/site";
import { ScrollReveal } from "./ScrollReveal";

const iconLink =
  "p-3 bg-control rounded-full text-muted hover:text-on-primary hover:bg-primary transition-all duration-300 transform hover:scale-110";

export const ContactFooter = () => {
  const { heading, email, linkedinUrl } = site.contact;

  return (
    <footer id="contact" className="py-20 border-t border-border/60 mt-20">
      <ScrollReveal className="px-6 md:px-20 max-w-7xl mx-auto flex flex-col items-center text-center">
        <h2 className="font-serif text-3xl text-heading mb-8">{heading}</h2>
        <div className="flex flex-row gap-8 justify-center items-center">
          {email && (
            <a href={`mailto:${email}`} className={iconLink} aria-label="Email">
              <Mail size={24} />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={iconLink}
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          )}
        </div>
        <p className="mt-12 text-muted text-sm">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </ScrollReveal>
    </footer>
  );
};
