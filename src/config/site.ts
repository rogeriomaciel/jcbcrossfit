export const SITE_CONFIG = {
  name: "JCB CrossFit",
  unitName: "Unidade Vera Cruz",
  tagline: "O Único Box Oficialmente Afiliado CrossFit® em Aparecida de Goiânia",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://jcbcrossfit.rogeriomaciel.com.br",
  officialDomain: "https://jcbcrossfit.com.br",
  headCoach: "Filipe Augusto",
  googleRating: "5.0",
  googleReviewsCount: "87+",
  wellhubPlan: "Wellhub (Gympass) a partir do plano Silver",
  openingHours: {
    weekdays: "Segunda a Sexta: 05:00 às 20:30",
    saturday: "Sábado: 08:00 às 10:00",
    sunday: "Domingo: Fechado",
  },
  whatsappNumber: "5562991756805",
  whatsappDisplay: "(62) 99175-6805",
  whatsappMessage:
    "Olá! Vim pelo site da JCB CrossFit e gostaria de agendar uma aula experimental na Unidade Vera Cruz.",
  address: {
    street: "R. Vitória, Quadra 08, Lote 10",
    neighborhood: "Setor Vera Cruz",
    city: "Aparecida de Goiânia",
    state: "GO",
    zip: "74976-197",
    full: "R. Vitória, Quadra 08, Lote 10 - Vera Cruz, Aparecida de Goiânia - GO, 74976-197",
  },
  links: {
    instagram: "https://www.instagram.com/jcbcrossfit/",
    googleMaps: "https://maps.app.goo.gl/RskACLSL2FKYNRtC7",
  },
} as const;

export function getWhatsappUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
