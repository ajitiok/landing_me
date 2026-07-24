import { cn } from "@/lib/utils";
import type { Experience } from "@/types";
import { FadeIn } from "@/components/ui/fade-in";

type TimelineItemProps = {
  experience: Experience;
  index?: number;
  isLast?: boolean;
  className?: string;
};

export function TimelineItem({
  experience,
  index = 0,
  isLast = false,
  className,
}: TimelineItemProps) {
  return (
    <FadeIn delay={index * 0.08} className={cn("relative pl-8", className)}>
      <span
        className="absolute left-0 top-2 size-2.5 rounded-full bg-accent"
        aria-hidden="true"
      />
      {!isLast ? (
        <span
          className="absolute left-[4px] top-6 h-[calc(100%-0.5rem)] w-px bg-border"
          aria-hidden="true"
        />
      ) : null}

      <div className={cn("pb-14", isLast && "pb-0")}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {experience.company}
            </h3>
            <p className="mt-1 text-base text-muted-foreground">
              {experience.role}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">{experience.period}</p>
        </div>

        <ul className="mt-6 space-y-3">
          {experience.highlights.map((highlight) => (
            <li
              key={highlight}
              className="text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-foreground">
          {experience.technologies.join(" · ")}
        </p>
      </div>
    </FadeIn>
  );
}
