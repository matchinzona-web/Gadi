import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "@/components/Logo";
import { site } from "@/config/site";

const callHref = site.locations.stores[0].phoneHref;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-sage transition-shadow duration-300 ${
        scrolled || menuOpen ? "shadow-card" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo />

        <nav aria-label="Menu principale" className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded text-sm font-semibold text-ink transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={callHref}
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xl font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-sage sm:inline-flex"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.cta.callLabel}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Chiudi il menu" : "Apri il menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-96 border-t border-ink/10" : "max-h-0"
        }`}
      >
        <nav aria-label="Menu mobile" className="mx-auto flex max-w-6xl flex-col px-5 py-4">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-semibold text-ink transition-colors hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={callHref}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xl font-bold text-white sm:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.cta.callLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}
