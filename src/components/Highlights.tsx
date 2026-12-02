import { Layers, Store, Tag, Users, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";

const ICONS: Record<string, LucideIcon> = {
  tag: Tag,
  users: Users,
  layers: Layers,
  store: Store,
};

export default function Highlights() {
  return (
    <section aria-label="Punti di forza" className="bg-cream py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {site.highlights.map((item, index) => {
          const Icon = ICONS[item.icon];
          return (
            <Reveal key={item.title} delay={index * 90}>
              <div className="flex h-full flex-col items-start gap-4 rounded-3xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/60 text-ink">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink sm:text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{item.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
