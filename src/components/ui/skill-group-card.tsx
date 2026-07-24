import { cn } from "@/lib/utils";
import type { SkillGroup } from "@/types";
import { FadeIn } from "@/components/ui/fade-in";

type SkillGroupCardProps = {
  group: SkillGroup;
  index?: number;
  className?: string;
};

export function SkillGroupCard({
  group,
  index = 0,
  className,
}: SkillGroupCardProps) {
  return (
    <FadeIn delay={index * 0.05} className={className}>
      <div className="h-full border-t border-border pt-6">
        <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {group.category}
        </h3>
        <ul className="mt-5 space-y-3">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className={cn("text-lg tracking-tight text-foreground sm:text-xl")}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </FadeIn>
  );
}
