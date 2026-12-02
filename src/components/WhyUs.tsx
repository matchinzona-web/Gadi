import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";

export default function WhyUs() {
  const { eyebrow, title, text, points, highlightNumber, highlightText, imageKey } = site.whyUs;
  const image = images[imageKey];

  return (
    <section id="perche-noi" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft sm:aspect-[5/4]"
            />
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-sage px-6 py-4 shadow-soft sm:right-8">
              <p className="font-heading text-3xl font-bold leading-none text-ink sm:text-4xl">{highlightNumber}</p>
              <p className="mt-1 max-w-[12rem] text-sm font-medium text-ink">{highlightText}</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-accent-hover">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>
          </Reveal>

          <ul className="mt-10 space-y-6">
            {points.map((point, index) => (
              <li key={point.title}>
                <Reveal delay={index * 100}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-ink sm:text-lg">{point.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/80 sm:text-base">{point.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
