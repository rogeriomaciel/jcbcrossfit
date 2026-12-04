const GALLERY_ITEMS = [
  {
    src: "/images/jcb-crossfit-skierg-estrutura.jpg",
    alt: "Estrutura completa da JCB CrossFit com SkiErg, esteira curva e rack de anilhas em Aparecida de Goiânia",
    caption: "Estrutura completa com SkiErg, ergômetros e área ampla de WOD",
  },
  {
    src: "/images/jcb-crossfit-assault-bike-aluna.jpg",
    alt: "Aluna sorrindo na Assault Bike durante treino na JCB CrossFit em Aparecida de Goiânia",
    caption: "Energia e acolhimento desde a primeira aula",
  },
  {
    src: "/images/jcb-crossfit-wod-ergometros.jpg",
    alt: "Alunas treinando em Assault Bike e BikeErg no rig oficial da JCB CrossFit",
    caption: "Equipamentos profissionais e turmas acompanhadas de perto",
  },
  {
    src: "/images/jcb-crossfit-esteira-curva.jpg",
    alt: "Aluno correndo na esteira curva de alta performance na JCB CrossFit",
    caption: "Condicionamento metabólico com esteiras curvas profissionais",
  },
  {
    src: "/images/jcb-crossfit-kids-familia.jpg",
    alt: "Crianças treinando na JCB CrossFit mostrando ambiente seguro e familiar",
    caption: "Ambiente seguro, saudável e para toda a família",
  },
];

export function BoxGallery() {
  return (
    <section id="estrutura" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">
            Por dentro do Box
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Estrutura real, equipamentos de ponta e comunidade forte
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Espaço preparado no Setor Vera Cruz com remos Concept2, Rogue Echo Bikes, SkiErg, esteiras curvas, rig
            completo, cordas, argolas e acompanhamento técnico para todas as idades.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-xl border border-primary/40 bg-card lg:col-span-4">
            <div className="bg-black">
              <video
                src="/videos/jcb-crossfit-manifesto.mp4"
                poster="/images/jcb-crossfit-video-poster.jpg"
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] max-h-[540px] w-full object-cover"
              >
                Seu navegador não suporta a reprodução de vídeo.
              </video>
            </div>
            <figcaption className="border-t border-border px-4 py-3 text-xs font-medium text-muted-foreground">
              Conheça o clima, os coaches e a estrutura oficial da JCB CrossFit por dentro.
            </figcaption>
          </figure>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {GALLERY_ITEMS.map((item, idx) => (
              <figure
                key={item.src}
                className={`group overflow-hidden rounded-lg border border-border bg-card ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <figcaption className="border-t border-border px-4 py-3 text-xs font-medium text-muted-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
