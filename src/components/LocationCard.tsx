import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { images, type ImageKey } from "@/config/images";

interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string;
  note: string;
  imageKey: ImageKey;
}

function mapsSearchUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function mapsEmbedUrl(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

interface LocationCardProps {
  store: Store;
  delay: number;
}

export default function LocationCard({ store, delay }: LocationCardProps) {
  const image = images[store.imageKey];

  return (
    <Reveal delay={delay} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card">
        <div className="relative aspect-video overflow-hidden">
          <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-hover shadow-card">
            {store.city}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
          <div>
            <h3 className="text-2xl font-bold text-ink">{store.name}</h3>
            {store.note && <p className="mt-2 text-sm font-semibold text-accent-hover">{store.note}</p>}
          </div>

          <ul className="space-y-3 text-sm text-ink sm:text-base">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{store.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{store.phone}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{store.hours}</span>
            </li>
          </ul>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={store.phoneHref}
              aria-label={`Chiama ${store.name} al numero ${store.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xl font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Chiama
            </a>
            <a
              href={mapsSearchUrl(store.address)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Indicazioni per ${store.name}, si apre in una nuova scheda`}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white px-5 py-3 text-xl font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Indicazioni
            </a>
          </div>

          <div className="mt-auto overflow-hidden rounded-2xl border border-ink/15">
            <iframe
              title={`Mappa di ${store.name}`}
              src={mapsEmbedUrl(store.address)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0"
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
