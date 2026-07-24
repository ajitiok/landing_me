import { cn } from "@/lib/utils";

type GeometricIllustrationProps = {
  className?: string;
};

export function GeometricIllustration({ className }: GeometricIllustrationProps) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full max-w-md justify-self-end",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <rect
          x="40"
          y="40"
          width="320"
          height="320"
          stroke="currentColor"
          strokeWidth="1"
          className="text-border"
        />
        <rect
          x="80"
          y="80"
          width="160"
          height="160"
          fill="currentColor"
          className="text-foreground/5 dark:text-foreground/10"
        />
        <circle
          cx="280"
          cy="160"
          r="72"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-accent"
        />
        <path
          d="M120 280 L200 200 L280 280"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-foreground/40"
        />
        <line
          x1="80"
          y1="320"
          x2="320"
          y2="320"
          stroke="currentColor"
          strokeWidth="1"
          className="text-border"
        />
        <rect
          x="240"
          y="240"
          width="80"
          height="80"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-foreground/30"
        />
        <circle
          cx="120"
          cy="120"
          r="8"
          fill="currentColor"
          className="text-accent"
        />
      </svg>
    </div>
  );
}
