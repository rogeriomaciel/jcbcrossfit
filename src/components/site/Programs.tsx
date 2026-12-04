import { ArrowUpRight } from "lucide-react";
import { getWhatsappUrl } from "@/config/site";

const PROGRAMS = [
  {
    tag: "Base & Técnica",
    title: "Iniciantes (Fundamentos)",
    description:
      "Introdução guiada aos movimentos básicos, mobilidade e controle de ritmo. Ideal para quem está começando do zero e quer segurança antes de acelerar.",
  },
  {
    tag: "Treino do Dia",
    title: "CrossFit (WOD)",
    description:
      "Sessões completas de 60 minutos combinando força, condicionamento metabólico e movimentos funcionais variados, sempre ajustados ao seu nível.",
  },
  {
    tag: "Performance",
    title: "LPO & Ginástica",
    description:
      "Refinamento técnico de levantamento de peso olímpico e habilidades ginásticas para quem busca superar marcas pessoais e competir.",
  },
];

export function Programs() {
  return (
    <section id="modalidades" className="border-b border-border bg-surface/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary">Treinamento</p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
              Estrutura para cada fase da sua evolução
            </h2>
          </div>

          <a
            href={getWhatsappUrl("Olá! Gostaria de saber os horários das aulas na JCB CrossFit (Unidade Vera Cruz).")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>Consultar grade de horários</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <div key={program.title} className="flex flex-col justify-between rounded-lg border border-border bg-card p-6">
              <div>
                <span className="inline-block rounded bg-secondary px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {program.tag}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-card-foreground">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{program.description}</p>
              </div>
              <a
                href={getWhatsappUrl(`Olá! Tenho interesse em ${program.title} na JCB CrossFit.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                <span>Quero experimentar</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
