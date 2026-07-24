import { siteConfig } from "@/lib/data";
import { Container } from "@/components/ui/container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Designed & Developed by{" "}
          <span className="text-foreground">{siteConfig.name}</span>
        </p>
        <p className="text-sm text-muted-foreground">© {year}</p>
      </Container>
    </footer>
  );
}
