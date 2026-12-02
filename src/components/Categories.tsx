import Reveal from "@/components/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";

export default function Categories() {
  const { title, intro, items } = site.categories;

  return (
    <section id="cosa-troviamo" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{intro}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {items.map((item, index) => {
            const image = images[item.imageKey];
            return (
              <Reveal key={item.id} delay={(index % 3) * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
                    <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white sm:text-2xl">{item.title}</h3>
                  </div>
                  <p className="flex-1 p-4 text-sm leading-relaxed text-ink/80 sm:p-5 sm:text-base">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
