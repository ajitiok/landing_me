import type { JSX } from "react";
import { cn } from "@/lib/utils";

type ProjectIllustrationProps = {
  slug: string;
  className?: string;
};

const frameClass =
  "h-full w-full text-foreground [&_rect.frame]:stroke-border [&_.accent]:stroke-accent [&_.accent-fill]:fill-accent [&_.soft]:fill-foreground/5 [&_.line]:stroke-foreground/25 [&_.muted]:stroke-border";

function VehicleMountedTerminal() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      <rect className="soft" x="56" y="56" width="160" height="220" />
      <rect x="76" y="80" width="120" height="80" stroke="currentColor" strokeWidth="1.5" className="line" />
      <rect x="88" y="96" width="40" height="8" className="accent-fill" opacity="0.8" />
      <rect x="88" y="116" width="72" height="6" className="soft" stroke="currentColor" strokeWidth="1" />
      <rect x="88" y="132" width="56" height="6" className="soft" stroke="currentColor" strokeWidth="1" />
      <circle cx="300" cy="120" r="48" className="accent" strokeWidth="1.5" />
      <path d="M260 200 H400" className="line" strokeWidth="1.5" />
      <path d="M280 220 H380 M290 240 H360" className="muted" strokeWidth="1" />
      <rect x="320" y="160" width="64" height="64" className="line" strokeWidth="1.5" />
    </svg>
  );
}

function YardManagementSystem() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => {
          const active = row === 1 && col === 2;
          return (
            <rect
              key={`${row}-${col}`}
              x={64 + col * 72}
              y={56 + row * 52}
              width="52"
              height="36"
              className={active ? "accent accent-fill" : "line"}
              strokeWidth="1.25"
              opacity={active ? 0.9 : 1}
              fillOpacity={active ? 0.12 : 0}
            />
          );
        })
      )}
      <circle cx="384" cy="74" r="6" className="accent-fill" />
    </svg>
  );
}

function SonarDashboard() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      <rect className="soft" x="48" y="48" width="120" height="204" />
      <rect x="64" y="72" width="88" height="10" className="accent-fill" opacity="0.7" />
      <rect x="64" y="96" width="72" height="8" className="line" strokeWidth="1" />
      <rect x="64" y="116" width="80" height="8" className="line" strokeWidth="1" />
      <rect x="64" y="136" width="64" height="8" className="line" strokeWidth="1" />
      <path
        d="M200 220 L240 160 L280 180 L320 100 L360 140 L400 80"
        className="accent"
        strokeWidth="1.75"
      />
      <path d="M200 240 H400" className="muted" strokeWidth="1" />
      <circle cx="320" cy="100" r="4" className="accent-fill" />
    </svg>
  );
}

function BotMonitoringDashboard() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={56 + i * 130}
            y="64"
            width="110"
            height="172"
            className="line"
            strokeWidth="1.25"
          />
          <circle
            cx={111 + i * 130}
            cy="120"
            r="18"
            className={i === 1 ? "accent" : "line"}
            strokeWidth="1.5"
          />
          <rect
            x={76 + i * 130}
            y="160"
            width="70"
            height="8"
            className="soft"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x={76 + i * 130}
            y="180"
            width="54"
            height="8"
            className="soft"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx={111 + i * 130}
            cy="214"
            r="5"
            className={i === 0 ? "accent-fill" : "line"}
            fill={i === 0 ? undefined : "transparent"}
            strokeWidth="1.25"
          />
        </g>
      ))}
    </svg>
  );
}

function CustomerPortal() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      <rect className="soft" x="56" y="56" width="368" height="40" />
      <rect x="72" y="68" width="96" height="16" className="accent-fill" opacity="0.75" />
      <rect x="56" y="112" width="176" height="128" className="line" strokeWidth="1.25" />
      <rect x="248" y="112" width="176" height="56" className="line" strokeWidth="1.25" />
      <rect x="248" y="184" width="176" height="56" className="line" strokeWidth="1.25" />
      <path d="M72 140 H216 M72 164 H196 M72 188 H208" className="muted" strokeWidth="1" />
    </svg>
  );
}

function EmailService() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      <rect x="120" y="64" width="240" height="172" className="line" strokeWidth="1.5" />
      <path d="M120 64 L240 150 L360 64" className="accent" strokeWidth="1.5" />
      <path d="M120 236 L200 170 M360 236 L280 170" className="muted" strokeWidth="1" />
      <rect x="168" y="176" width="144" height="10" className="soft" stroke="currentColor" strokeWidth="1" />
      <rect x="188" y="198" width="104" height="10" className="soft" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const illustrations: Record<string, () => JSX.Element> = {
  "vehicle-mounted-terminal": VehicleMountedTerminal,
  "yard-management-system": YardManagementSystem,
  "sonar-dashboard": SonarDashboard,
  "bot-monitoring-dashboard": BotMonitoringDashboard,
  "customer-portal": CustomerPortal,
  "email-service": EmailService,
};

function FallbackIllustration() {
  return (
    <svg viewBox="0 0 480 300" fill="none" className={frameClass} aria-hidden>
      <rect className="frame" x="24" y="24" width="432" height="252" strokeWidth="1" />
      <circle cx="240" cy="150" r="56" className="accent" strokeWidth="1.5" />
      <rect x="180" y="210" width="120" height="20" className="line" strokeWidth="1.25" />
    </svg>
  );
}

export function ProjectIllustration({ slug, className }: ProjectIllustrationProps) {
  const Illustration = illustrations[slug] ?? FallbackIllustration;

  return (
    <div
      className={cn(
        "overflow-hidden border border-border bg-muted/30 transition-colors duration-300 group-hover:border-accent/30",
        className
      )}
      aria-hidden="true"
    >
      <Illustration />
    </div>
  );
}
