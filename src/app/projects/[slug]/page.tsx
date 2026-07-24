import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects, siteConfig } from "@/lib/data";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { ProjectIllustration } from "@/components/ui/project-illustration";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} | ${siteConfig.name}`,
      description: project.description,
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Container className="py-16 sm:py-24">
          <FadeIn>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to projects
            </Link>

            <p className="mt-10 text-sm uppercase tracking-[0.14em] text-muted-foreground">
              Case Study
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className="mt-12">
            <ProjectIllustration
              slug={project.slug}
              className="aspect-[16/9]"
            />
          </FadeIn>

          <div className="mt-14 grid gap-12 border-t border-border pt-12 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn delay={0.1} className="space-y-8">
              <div>
                <h2 className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                  Role
                </h2>
                <p className="mt-2 text-lg text-foreground">{project.role}</p>
              </div>
              <div>
                <h2 className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                  Technology
                </h2>
                <p className="mt-2 text-lg text-foreground">
                  {project.technologies.join(" · ")}
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}?subject=Case study: ${project.name}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 gap-2 px-5 text-sm"
                )}
              >
                Discuss this project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </FadeIn>

            <FadeIn delay={0.14}>
              <h2 className="text-sm uppercase tracking-[0.14em] text-muted-foreground">
                Outcomes
              </h2>
              <ul className="mt-5 space-y-4">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="border-l-2 border-border pl-4 text-base leading-relaxed text-muted-foreground"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
