import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { FadeIn } from "@/components/ui/fade-in";
import { ProjectIllustration } from "@/components/ui/project-illustration";

type ProjectCardProps = {
  project: Project;
  index?: number;
  className?: string;
};

export function ProjectCard({ project, index = 0, className }: ProjectCardProps) {
  return (
    <FadeIn delay={index * 0.05} className={cn("group", className)}>
      <article className="flex h-full flex-col border-t border-border pt-8">
        <ProjectIllustration
          slug={project.slug}
          className="mb-6 aspect-[16/10]"
        />

        <div className="flex flex-1 flex-col">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.description}
          </p>

          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Role</dt>
              <dd className="mt-1 text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Technology</dt>
              <dd className="mt-1 text-foreground">
                {project.technologies.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Case Study
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}
