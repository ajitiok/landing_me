import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig, socialLinks } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/fade-in";

export function ContactSection() {
  return (
    <Section id="contact" className="border-t border-border">
      <SectionHeading
        title="Contact"
        description="Open to conversations about frontend architecture, product engineering, and collaboration."
      />

      <FadeIn className="grid gap-10 sm:grid-cols-2">
        <div className="space-y-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between border-b border-border pb-4 text-lg text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        <div className="space-y-8">
          <div className="flex items-start gap-3 text-muted-foreground">
            <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm uppercase tracking-[0.14em]">Location</p>
              <p className="mt-2 text-lg text-foreground">{siteConfig.location}</p>
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
              Phone
            </p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="mt-2 inline-block text-lg text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
