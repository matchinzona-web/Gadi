import logoGadi from "../images/logoGadi.jpg";

export interface SiteImage {
  src: string;
  alt: string;
}

/*
 * Immagini del sito. Per sostituire un'immagine cambia solo "src" (URL) e "alt" (descrizione).
 * Tutte le immagini sono segnaposto gratuiti di Pexels.
 */
export const images = {
  logo: {
    src: logoGadi,
    alt: "Logo Gadì Moda",
  },
  // Immagine di sfondo a tutto schermo nella prima schermata (hero). Consigliato: 1920x1080 px, orizzontale.
  heroBackground: {
    src: "https://images.pexels.com/photos/8386643/pexels-photo-8386643.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    alt: "Un grande scaffale di abiti colorati in un negozio di abbigliamento Gadì Moda",
  },
  // Card "Donna" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaDonna: {
    src: "https://images.pexels.com/photos/8306361/pexels-photo-8306361.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Donna che sfoglia abiti appesi in una boutique",
  },
  // Card "Uomo" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaUomo: {
    src: "https://images.pexels.com/photos/31318445/pexels-photo-31318445.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Camicie e abiti da uomo esposti in negozio",
  },
  // Card "Bambino" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaBambino: {
    src: "https://images.pexels.com/photos/8084059/pexels-photo-8084059.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Bambina con un outfit alla moda in un negozio",
  },
  // Card "Neonato" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaNeonato: {
    src: "https://images.pexels.com/photos/26795357/pexels-photo-26795357.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Neonato avvolto in una morbida coperta",
  },
  // Card "Intimo" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaIntimo: {
    src: "https://images.pexels.com/photos/9132316/pexels-photo-9132316.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Set di intimo in pizzo appeso a una gruccia",
  },
  // Card "Calzature" nella griglia delle categorie. Consigliato: 800x1000 px, verticale.
  categoriaCalzature: {
    src: "https://images.pexels.com/photos/17235987/pexels-photo-17235987.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop",
    alt: "Sandali in pelle esposti sugli scaffali di un negozio di scarpe",
  },
  // Immagine a lato della sezione "Perché sceglierci". Consigliato: 900x1000 px, verticale o quadrata.
  perche: {
    src: "https://images.pexels.com/photos/31168538/pexels-photo-31168538.jpeg?auto=compress&cs=tinysrgb&w=900&h=1000&fit=crop",
    alt: "Interno luminoso del negozio con abiti ordinati sugli espositori",
  },
  // Foto della sede di Cassino (Pignataro Interamna) nella card "Dove siamo". Consigliato: 1200x800 px, orizzontale.
  sedeCassino: {
    src: "https://images.pexels.com/photos/31763620/pexels-photo-31763620.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    alt: "Vetrina del negozio Gadì Moda di Cassino con manichini e abiti in esposizione",
  },
  // Foto della sede di Latina nella card "Dove siamo". Consigliato: 1200x800 px, orizzontale.
  sedeLatina: {
    src: "https://images.pexels.com/photos/7629181/pexels-photo-7629181.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    alt: "Esterno del negozio Gadì Moda di Latina con insegne luminose",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
