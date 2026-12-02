import type { ImageKey } from "@/config/images";

export const site = {
  name: "Gadì Moda",
  slogan: "Abbigliamento low cost per tutta la famiglia",
  cta: {
    callLabel: "Chiama ora",
    findStoreLabel: "Trova il tuo negozio",
    findStoreHref: "#dove-siamo",
  },
  nav: [
    { label: "Cosa troviamo", href: "#cosa-troviamo" },
    { label: "Perché noi", href: "#perche-noi" },
    { label: "Dove siamo", href: "#dove-siamo" },
    { label: "Contatti", href: "#contatti" },
  ],
  hero: {
    badge: "Prezzi da 3,99€",
    title: "Il look giusto per tutta la famiglia, a prezzi che sorridono",
    subtitle:
      "Abbigliamento, intimo e calzature per uomo, donna, bambino e neonato. Prezzi da 3,99€.",
  },
  highlights: [
    {
      icon: "tag",
      title: "Prezzi da 3,99€",
      text: "Ogni giorno, senza attese e senza giri di parole.",
    },
    {
      icon: "users",
      title: "Per tutta la famiglia",
      text: "Dal neonato ai nonni, trovate tutto sotto lo stesso tetto.",
    },
    {
      icon: "layers",
      title: "Grande assortimento",
      text: "Capi per ogni stagione, ogni occasione e ogni gusto.",
    },
    {
      icon: "store",
      title: "Due negozi nel Lazio",
      text: "A Pignataro Interamna (FR) e a Latina, pronti ad accogliervi.",
    },
  ],
  categories: {
    title: "Cosa troviamo da Gadì Moda",
    intro: "Dal guardaroba di tutti i giorni alle occasioni speciali, c'è spazio per ognuno di voi.",
    items: [
      {
        id: "donna",
        title: "Donna",
        text: "Maglie, pantaloni, gonne e vestiti per ogni giorno e per le serate speciali.",
        imageKey: "categoriaDonna",
      },
      {
        id: "uomo",
        title: "Uomo",
        text: "Camicie, jeans, felpe e abbigliamento casual o elegante a prezzi giusti.",
        imageKey: "categoriaUomo",
      },
      {
        id: "bambino",
        title: "Bambino",
        text: "Abiti comodi e resistenti per giocare, correre e crescere felici.",
        imageKey: "categoriaBambino",
      },
      {
        id: "neonato",
        title: "Neonato",
        text: "Tutine, body e copertine morbide per i primi giorni di vita.",
        imageKey: "categoriaNeonato",
      },
      {
        id: "intimo",
        title: "Intimo",
        text: "Biancheria e intimo per uomo, donna e bambino, comodo e per tutti i giorni.",
        imageKey: "categoriaIntimo",
      },
      {
        id: "calzature",
        title: "Calzature",
        text: "Scarpe e sandali per ogni piede, dalla scuola al tempo libero.",
        imageKey: "categoriaCalzature",
      },
    ] satisfies {
      id: string;
      title: string;
      text: string;
      imageKey: ImageKey;
    }[],
  },
  whyUs: {
    eyebrow: "Perché sceglierci",
    title: "Qualità vera, prezzi che non fanno paura",
    text: "Da Gadì Moda entrate con calma, scegliete con il vostro tempo e uscite con il sorriso.",
    points: [
      {
        title: "Qualità e prezzo",
        text: "Capi selezionati con cura, pensati per durare nel tempo senza pesare sul portafoglio.",
      },
      {
        title: "Tutta la famiglia in un unico posto",
        text: "Non dovete girare mezza città: uomo, donna, bambino, neonato, intimo e scarpe sono tutti qui.",
      },
      {
        title: "Ampi punti vendita",
        text: "Spazi luminosi e ordinati, dove muoversi è facile anche con il passeggino.",
      },
      {
        title: "Personale cordiale",
        text: "Il nostro staff è sempre pronto a consigliarvi la taglia e il capo giusto.",
      },
    ],
    highlightNumber: "800 mq",
    highlightText: "di spazio per tutta la famiglia nel negozio di Pignataro Interamna",
    imageKey: "perche" as ImageKey,
  },
  locations: {
    title: "Dove siamo",
    intro: "Due negozi a pochi passi da voi, con lo stesso assortimento e lo stesso spirito di sempre.",
    stores: [
      {
        id: "cassino",
        name: "Gadì Moda Cassino",
        city: "Pignataro Interamna (FR)",
        address: "Strada Statale Ausonia (Cassino-Formia) Km 7,7, Pignataro Interamna (FR)",
        phone: "0776 274625",
        phoneHref: "tel:+390776274625",
        // TODO: DA VERIFICARE CON IL CLIENTE - orari segnaposto
        hours: "Lun-Sab 9:00-20:00",
        note: "Oltre 800 mq per tutta la famiglia",
        imageKey: "sedeCassino",
      },
      {
        id: "latina",
        name: "Gadì Moda Latina",
        city: "Latina",
        address: "Via Pontina Km 79, 04100 Latina",
        phone: "0773 251146",
        phoneHref: "tel:+390773251146",
        // TODO: DA VERIFICARE CON IL CLIENTE - orari segnaposto
        hours: "Lun-Sab 9:00-20:00",
        note: "",
        imageKey: "sedeLatina",
      },
    ] satisfies {
      id: string;
      name: string;
      city: string;
      address: string;
      phone: string;
      phoneHref: string;
      hours: string;
      note: string;
      imageKey: ImageKey;
    }[],
  },

  social: {
    title: "Seguici per scoprire le novità",
    text: "Nuovi arrivi, consigli e tanta voglia di vestire la vostra famiglia: ci trovate sui nostri canali.",
    links: [
      {
        id: "instagram-cassino",
        label: "Instagram Cassino",
        platform: "instagram",
        href: "https://www.instagram.com/gadimodacassino/",
      },
      {
        id: "instagram-latina",
        label: "Instagram Latina",
        platform: "instagram",
        href: "https://www.instagram.com/gadi_moda_latina/",
      },
      {
        id: "facebook-latina",
        label: "Facebook Latina",
        platform: "facebook",
        href: "https://www.facebook.com/gadimodalatina/",
      },
    ],
  },
  footer: {
    tagline: "Abbigliamento low cost per tutta la famiglia, a Cassino e Latina.",
  },
};
