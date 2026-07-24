import { experiences } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TimelineItem } from "@/components/ui/timeline-item";

export function ExperienceSection() {
  return (
    <Section id="experience" className="border-t border-border">
      <SectionHeading
        title="Experience"
        description="Selected roles where I shipped enterprise frontend and full stack products."
      />

      <div>
        {experiences.map((experience, index) => (
          <TimelineItem
            key={experience.company}
            experience={experience}
            index={index}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
