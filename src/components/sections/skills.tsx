import { skillGroups } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillGroupCard } from "@/components/ui/skill-group-card";

export function SkillsSection() {
  return (
    <Section id="skills" className="border-t border-border">
      <SectionHeading
        title="Skills"
        description="Tools and technologies I use to design, build, and ship products."
      />

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <SkillGroupCard key={group.category} group={group} index={index} />
        ))}
      </div>
    </Section>
  );
}
