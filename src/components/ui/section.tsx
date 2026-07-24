import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

type SectionProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  contained?: boolean;
  children?: ReactNode;
};

export function Section({
  id,
  className,
  children,
  contained = true,
  ...props
}: SectionProps) {
  const content = contained ? <Container>{children}</Container> : children;

  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-24 sm:py-28", className)}
      {...props}
    >
      {content}
    </section>
  );
}
