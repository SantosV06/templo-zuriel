import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useLocale, type Locale } from "@/lib/i18n";
import { places } from "@/lib/places";

const links = [
  { to: "/", key: "home", exact: true },
  { to: "/nosotros", key: "about", exact: false },
  { to: "/sedes", key: "campuses", exact: false },
  { to: "/redes", key: "social", exact: false },
  { to: "/participa", key: "join", exact: false },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const { t, locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <img
              src="/logo.jpg"
              alt=""
              width={508}
              height={528}
              className="h-11 w-11 shrink-0 object-contain"
            />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-none tracking-tight">
                {t.brand}
              </span>
              <span className="mt-1 block truncate text-xs text-ink-soft">{t.tagline}</span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label={t.nav.menu}>
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="rounded-full px-3 py-2 text-sm text-ink-soft data-[status=active]:bg-paper-2 data-[status=active]:text-ink"
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <LangSwitch locale={locale} setLocale={setLocale} label={t.lang.label} />

          <button
            type="button"
            className="btn btn-line px-3 lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line px-5 py-3 lg:hidden" aria-label={t.nav.menu}>
            <ul className="grid gap-1">
              {links.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.exact }}
                    className="block rounded-md px-3 py-3 text-ink data-[status=active]:bg-paper-2"
                    onClick={() => setOpen(false)}
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-display text-2xl tracking-tight">{t.brand}</p>
            <p className="mt-2 max-w-sm text-ink-soft">{t.footer.verse}</p>
            <p className="mt-6 text-sm text-ink-soft">
              {t.footer.rights}
              <span className="mx-2">·</span>
              {t.place}
            </p>
          </div>
          <div className="flex flex-wrap content-start gap-x-5 gap-y-3 text-sm">
            <a className="text-ink-soft hover:text-ink" href={places.socials.facebook}>
              Facebook
            </a>
            <a className="text-ink-soft hover:text-ink" href={places.socials.instagram}>
              Instagram
            </a>
            <a className="text-ink-soft hover:text-ink" href={places.socials.youtube}>
              YouTube
            </a>
            <Link to="/registro" className="text-ink-soft hover:text-ink">
              {t.nav.registry}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LangSwitch({
  locale,
  setLocale,
  label,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: string;
}) {
  return (
    <div
      className="ml-auto flex rounded-full border border-line p-1 lg:ml-2"
      role="group"
      aria-label={label}
    >
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={locale === code}
          className={
            "min-h-11 min-w-11 rounded-full px-2 text-xs font-medium tracking-wide " +
            (locale === code ? "bg-dove-deep text-paper" : "text-ink-soft")
          }
          onClick={() => setLocale(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-14 pb-8">
      <p className="text-xs font-medium tracking-widest text-dove uppercase">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">{lead}</p>
    </header>
  );
}
