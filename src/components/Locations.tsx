import Reveal from "@/components/Reveal";
import LocationCard from "@/components/LocationCard";
import { site } from "@/config/site";

export default function Locations() {
  const { title, intro, stores } = site.locations;

  return (
    <section id="dove-siamo" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{intro}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {stores.map((store, index) => (
            <LocationCard key={store.id} store={store} delay={index * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
