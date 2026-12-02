import { SOCIAL_ICONS } from "@/lib/socialIcons";
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";

export default function Social() {
  const { title, text, links } = site.social;

  return (
    <section id="social" className="bg-cream py-20 sm:py-24">
      <Reveal className="mx-auto max-w-3xl px-5 text-center lg:px-8">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
          {links.map((link) => {
            const Icon = SOCIAL_ICONS[link.platform];
            return (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label}, si apre in una nuova scheda`}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-6 py-3.5 text-xl font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {link.label}
              </a>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
