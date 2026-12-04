import { Dumbbell, MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsappUrl } from "@/config/site";

const NAV_LINKS = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Localização", href: "#contato" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Dumbbell className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wider uppercase text-foreground">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-[11px] font-medium tracking-widest uppercase text-primary">
              Afiliada Oficial • Vera Cruz
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={getWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Aula Experimental</span>
        </a>
      </div>
    </header>
  );
}
