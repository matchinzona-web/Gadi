import Logo from "@/components/Logo";
import { SOCIAL_ICONS } from "@/lib/socialIcons";
import { site } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contatti" className="bg-sage text-ink">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink/80">{site.footer.tagline}</p>
        </div>

        {site.locations.stores.map((store) => (
          <div key={store.id}>
            <h3 className="font-heading text-base font-bold text-ink">{store.name}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>{store.address}</li>
              <li>
                <a
                  href={store.phoneHref}
                  className="rounded font-semibold text-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  {store.phone}
                </a>
              </li>
              <li>{store.hours}</li>
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-heading text-base font-bold text-ink">Seguici</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {site.social.links.map((link) => {
              const Icon = SOCIAL_ICONS[link.platform];
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label}, si apre in una nuova scheda`}
                    className="inline-flex items-center gap-2 rounded font-semibold text-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-ink/80 sm:flex-row lg:px-8">
          <p>
            © {year} {site.name}
          </p>
          <nav aria-label="Link del sito">
            <ul className="flex gap-6">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="rounded font-semibold text-ink transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
