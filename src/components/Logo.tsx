import { Shirt } from "lucide-react";
import { images } from "@/config/images";
import { site } from "@/config/site";

export default function Logo() {
  return (
    <a href="#top" aria-label={`${site.name} - torna all'inizio`} className="inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-sage">
      {images.logo.src ? (
        <img src={images.logo.src} alt={images.logo.alt} className="h-10 w-auto" />
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white shadow-soft">
          <Shirt className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <span className="font-heading text-xl font-bold tracking-tight text-ink">{site.name}</span>
    </a>
  );
}
