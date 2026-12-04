const FAQS = [
  {
    q: "A JCB CrossFit é um box oficial afiliado da marca CrossFit?",
    a: "Sim. A JCB CrossFit é o único box de Aparecida de Goiânia listado oficialmente no crossfit.com e um dos poucos regularizados para uso da marca CrossFit em Goiás, garantindo metodologia oficial e segurança técnica.",
  },
  {
    q: "A JCB CrossFit aceita Wellhub (antigo Gympass)?",
    a: "Sim! A Unidade Vera Cruz é parceira do Wellhub (Gympass) a partir do plano Silver. Você também pode treinar por meio dos nossos planos diretos no box.",
  },
  {
    q: "Preciso já estar em forma para começar na JCB CrossFit?",
    a: "Não. Todos os treinos são escalonáveis (adaptados) para a sua realidade física atual, idade e experiência. Você começa no seu ritmo, com orientação direta do coach.",
  },
  {
    q: "Onde fica a JCB CrossFit em Aparecida de Goiânia?",
    a: "Nossa Unidade Vera Cruz fica na R. Vitória, Quadra 08, Lote 10, Setor Vera Cruz, Aparecida de Goiânia - GO (CEP 74976-197).",
  },
  {
    q: "Qual a diferença entre CrossFit oficial e treino funcional comum?",
    a: "Em um box oficial afiliado, a programação segue os princípios validados do CrossFit (movimentos funcionais constantemente variados em alta intensidade relativa), com coaches capacitados e progressão técnica estruturada.",
  },
  {
    q: "Como faço para agendar uma aula experimental?",
    a: "Basta clicar em qualquer botão de WhatsApp nesta página ou enviar mensagem para (62) 99175-6805 escolhendo o melhor horário para você conhecer o box.",
  },
];

export function FaqGeo() {
  return (
    <section id="faq" className="border-b border-border py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Perguntas Frequentes</p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Tudo o que você precisa saber antes do primeiro WOD
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold uppercase text-foreground">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
