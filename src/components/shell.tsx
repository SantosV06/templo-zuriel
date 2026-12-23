import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLocale, type Locale } from "@/lib/i18n";
import { places } from "@/lib/places";

const links = [
  { to: "/", key: "home", exact: true },
  { to: "/nosotros", key: "about", exact: false },
  { to: "/sedes", key: "campuses", exact: false },
  { to: "/redes", key: "social", exact: false },
  { to: "/participa", key: "join", exact: false },
  { to: "/registro", key: "registry", exact: false },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const { t, locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    let armed = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, 350);
    const close = () => {
      if (armed) setOpen(false);
    };
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("wheel", close, { passive: true });
    window.addEventListener("touchmove", close, { passive: true });
    return () => {
      window.clearTimeout(arm);
      window.removeEventListener("scroll", close);
      window.removeEventListener("wheel", close);
      window.removeEventListener("touchmove", close);
    };
  }, [open]);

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
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl tracking-tight">{t.brand}</p>
            <p className="mt-2 text-ink-soft">{t.footer.verse}</p>
            <p className="mt-1 text-sm text-ink-soft">{t.footer.rights}</p>
            <address className="mt-5 text-sm text-ink-soft not-italic">
              <span className="block">Calle Principal, Cerro Batea</span>
              <span className="block">Mano de Piedra, San Miguelito</span>
              <span className="block">Panamá</span>
              <a className="mt-2 inline-block text-ink hover:underline" href={places.dos.maps}>
                {t.campuses.dosName}
              </a>
            </address>
          </div>
          <div className="flex items-center gap-3">
            <SocialLink href={places.socials.facebook} label="Facebook">
              <FacebookIcon />
            </SocialLink>
            <SocialLink href={places.socials.instagram} label="Instagram">
              <InstagramIcon />
            </SocialLink>
            <SocialLink href={places.socials.youtube} label="YouTube">
              <YouTubeIcon />
            </SocialLink>
          </div>
        </div>
      </footer>
      <CookieNotice />
    </div>
  );
}

function CookieNotice() {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("zuriel-cookies") !== "1") setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-5 py-4">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">{t.cookies.text}</p>
        <button
          type="button"
          className="btn btn-primary shrink-0"
          onClick={() => {
            localStorage.setItem("zuriel-cookies", "1");
            setVisible(false);
          }}
        >
          {t.cookies.accept}
        </button>
      </div>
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

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:bg-paper-2"
    >
      {children}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.3-2.8h-2.6z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
      <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.5v-6.6l5.2 3.3-5.2 3.3z" />
    </svg>
  );
}
