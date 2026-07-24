import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { FadeIn } from "@/components/ui/fade-in";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected product work across logistics, media intelligence, and customer platforms.",
};

export default function ProjectsPage() {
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
              Back
            </Link>
            <h1 className="mt-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Selected product work across logistics, media intelligence, and
              customer platforms.
            </p>
          </FadeIn>

          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
