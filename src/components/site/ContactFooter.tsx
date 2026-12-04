import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsappUrl } from "@/config/site";

export function ContactFooter() {
  return (
    <footer id="contato" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-primary">
              {SITE_CONFIG.unitName}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
              Venha conhecer o box pessoalmente
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Agende sua aula experimental pelo WhatsApp e sinta na prática a energia de treinar em um box oficial
              CrossFit em Aparecida de Goiânia.
            </p>

            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{SITE_CONFIG.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{SITE_CONFIG.whatsappDisplay}</span>
              </p>
              <div className="border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold uppercase tracking-wider text-foreground">Horário de Funcionamento</p>
                <p className="mt-1">{SITE_CONFIG.openingHours.weekdays}</p>
                <p>{SITE_CONFIG.openingHours.saturday} • {SITE_CONFIG.openingHours.sunday}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 rounded-lg border border-border bg-card p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold uppercase text-foreground">
              Canais Oficiais
            </h3>
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>Google Maps</span>
              </a>
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Instagram className="h-4 w-4 text-primary" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} — {SITE_CONFIG.unitName}. Todos os direitos reservados.
          </p>
          <p>Aparecida de Goiânia — GO</p>
        </div>
      </div>
    </footer>
  );
}
