import { Award, Flame, ShieldCheck, Users } from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Marca Oficial Regularizada",
    description:
      "Um dos poucos boxes oficialmente afiliados CrossFit em Goiás. Você treina com metodologia autêntica, padrão técnico internacional e segurança.",
  },
  {
    icon: Award,
    title: "Coaching Próximo de Verdade",
    description:
      "Turmas acompanhadas de perto para corrigir postura, ensinar técnica de levantamento e evoluir cargas sem improviso.",
  },
  {
    icon: Flame,
    title: "Escalonamento Inteligente",
    description:
      "Nunca treinou ou está parado há anos? Todo WOD é adaptado à sua condição atual mantendo o mesmo estímulo e resultado.",
  },
  {
    icon: Users,
    title: "Comunidade que Sustenta",
    description:
      "Ambiente acolhedor no Setor Vera Cruz onde alunos novos e experientes treinam juntos, criam constância e comemoram cada evolução.",
  },
];

export function AuthorityPillars() {
  return (
    <section id="diferenciais" className="border-b border-border py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">
            Por que treinar em um box oficial
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Autoridade técnica que protege sua saúde e acelera resultados
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold uppercase text-card-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
