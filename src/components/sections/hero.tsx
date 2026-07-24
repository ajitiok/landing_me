import Link from "next/link";
import { ArrowDownRight, Download } from "lucide-react";
import { heroContent } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/fade-in";
import { GeometricIllustration } from "@/components/ui/geometric-illustration";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="border-b border-border">
      <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-32">
        <div>
          <FadeIn>
            <p className="text-base text-muted-foreground sm:text-lg">
              {heroContent.greeting}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {heroContent.name}
            </h1>
          </FadeIn>

          <FadeIn delay={0.08} className="mt-6 space-y-1.5">
            {heroContent.roles.map((role) => (
              <p
                key={role}
                className="text-lg text-muted-foreground sm:text-xl"
              >
                {role}
              </p>
            ))}
          </FadeIn>

          <FadeIn delay={0.14}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {heroContent.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 px-5 text-sm"
              )}
            >
              View Projects
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="/aji_tio_kuswandhito_cv.pdf"
              download
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 px-5 text-sm"
              )}
            >
              Download CV
              <Download className="size-4" aria-hidden="true" />
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.12} className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-md lg:justify-self-end">
          <GeometricIllustration />
        </FadeIn>
      </Container>
    </section>
  );
}
