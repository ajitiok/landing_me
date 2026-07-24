import { aboutContent } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/ui/fade-in";

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading
        title="About"
        description="A short introduction to who I am and how I work."
      />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <FadeIn>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {aboutContent.intro}
          </p>
        </FadeIn>

        <FadeIn delay={0.08} className="space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
              Experience
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              {aboutContent.years} years
            </p>
            <p className="mt-1 text-muted-foreground">{aboutContent.focus}</p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
              Tech
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              {aboutContent.technologies.join(" · ")}
            </p>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
