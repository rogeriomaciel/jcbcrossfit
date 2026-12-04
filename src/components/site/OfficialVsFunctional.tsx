import { CheckCircle2, XCircle } from "lucide-react";
import { getWhatsappUrl } from "@/config/site";

const OFFICIAL_ITEMS = [
  "Único box de Aparecida de Goiânia listado oficialmente no crossfit.com",
  "Coaching presencial corrigindo postura e técnica em cada série",
  "Treinos 100% escalonáveis para quem está começando do zero",
  "Comunidade forte com eventos tradicionais (ex.: Aulão da Madrugada)",
  "Aceita Wellhub (Gympass) a partir do plano Silver",
];

const GENERIC_ITEMS = [
  "Treinos funcionais improvisados sem metodologia oficial CrossFit",
  "Salas lotadas ou musculação sem acompanhamento técnico próximo",
  "Mesma ficha repetitiva sem progressão real de força e condicionamento",
  "Ambiente impessoal onde você treina sozinho e desiste rápido",
];

export function OfficialVsFunctional() {
  return (
    <section id="oficial" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">
            Comparativo Real
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Por que treinar em um Box Oficial CrossFit® e não em treino genérico?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Nem todo espaço que usa caixas e barras pratica CrossFit oficial. A diferença está na metodologia, na
            certificação e no cuidado técnico com cada movimento.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-primary/50 bg-card p-6 sm:p-8">
            <span className="inline-block rounded bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              JCB CrossFit • Box Oficial
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold uppercase text-foreground">
              Padrão Oficial + Comunidade Real
            </h3>
            <ul className="mt-6 space-y-3.5">
              {OFFICIAL_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={getWhatsappUrl("Olá! Quero conhecer a metodologia oficial da JCB CrossFit em uma aula experimental.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Agendar minha aula experimental
            </a>
          </div>

          <div className="rounded-lg border border-border bg-surface/60 p-6 sm:p-8">
            <span className="inline-block rounded bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Funcional Genérico / Academia Comum
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold uppercase text-muted-foreground">
              O que trava sua evolução
            </h3>
            <ul className="mt-6 space-y-3.5">
              {GENERIC_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
