import { projects } from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";

export function ProjectsSection() {
  return (
    <Section id="projects" className="border-t border-border">
      <SectionHeading
        title="Projects"
        description="Selected product work across logistics, media intelligence, and customer platforms."
      />

      <div className="grid gap-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
