import { ArrowRight, MapPin, ShieldCheck, Star } from "lucide-react";
import { SITE_CONFIG, getWhatsappUrl } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface via-background to-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase text-primary">
                <ShieldCheck className="h-4 w-4" />
                <span>Único Box Oficial CrossFit® em Aparecida de Goiânia</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>
                  {SITE_CONFIG.googleRating} ({SITE_CONFIG.googleReviewsCount} avaliações no Google)
                </span>
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-wide uppercase text-foreground sm:text-6xl sm:leading-[1.08]">
              CrossFit de verdade em{" "}
              <span className="text-primary">Aparecida de Goiânia</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Na <strong className="text-foreground">{SITE_CONFIG.name} ({SITE_CONFIG.unitName})</strong>, você treina
              com metodologia oficial CrossFit, acompanhamento técnico próximo do Head Coach{" "}
              <strong className="text-foreground">{SITE_CONFIG.headCoach}</strong> e treinos adaptáveis do iniciante ao
              atleta.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Agendar Aula Experimental</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-6 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>Ver no Google Maps</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border/70 pt-8 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">Oficial</p>
                <p className="text-xs text-muted-foreground">Afiliação regularizada CrossFit®</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">Nota 5.0★</p>
                <p className="text-xs text-muted-foreground">87+ avaliações reais no Google</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">Wellhub</p>
                <p className="text-xs text-muted-foreground">Aceito a partir do plano Silver</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase text-foreground">Vera Cruz</p>
                <p className="text-xs text-muted-foreground">Aparecida de Goiânia — GO</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              <img
                src="/images/jcb-crossfit-comunidade-box.jpg"
                alt="Comunidade de alunos e coaches da JCB CrossFit no box do Setor Vera Cruz em Aparecida de Goiânia"
                className="aspect-[4/3] w-full object-cover"
                fetchPriority="high"
              />
              <div className="flex items-center justify-between border-t border-border bg-card/95 px-4 py-3 text-xs">
                <span className="font-semibold uppercase tracking-wider text-foreground">
                  Comunidade JCB CrossFit
                </span>
                <span className="font-medium text-primary">Vera Cruz — GO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
