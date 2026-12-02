import { ArrowDown, MapPin, Phone } from "lucide-react";
import { images } from "@/config/images";
import { site } from "@/config/site";

const callHref = site.locations.stores[0].phoneHref;

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <img
        src={images.heroBackground.src}
        alt={images.heroBackground.alt}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-ink/90 via-ink/70 to-ink/50" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <span
            className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xl font-bold text-white shadow-soft"
          >
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            {site.hero.badge}
          </span>

          <h1 className="animate-fade-up mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: "100ms" }}>
            {site.hero.title}
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-cream sm:text-lg" style={{ animationDelay: "200ms" }}>
            {site.hero.subtitle}
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "300ms" }}>
            <a
              href={site.cta.findStoreHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-xl font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {site.cta.findStoreLabel}
            </a>
            <a
              href={callHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 text-xl font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {site.cta.callLabel}
            </a>
          </div>
        </div>
      </div>

      <a
        href={site.cta.findStoreHref}
        aria-label={site.cta.findStoreLabel}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/40 p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:flex"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
