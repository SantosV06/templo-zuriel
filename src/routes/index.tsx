import { createFileRoute, Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { places } from "@/lib/places";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { t } = useLocale();
  const h = t.home;

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-14 pb-16 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-xs font-medium tracking-widest text-dove uppercase">{h.eyebrow}</p>
          <h1 className="mt-4 text-5xl leading-[1.05] sm:text-7xl">{t.brand}</h1>
          <p className="mt-4 font-display text-2xl text-dove-deep sm:text-3xl">{t.tagline}</p>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/participa" className="btn btn-primary">
              {h.join}
            </Link>
            <Link to="/sedes" className="btn btn-line">
              {t.nav.visit}
            </Link>
          </div>
        </div>
        <aside className="rounded-xl border border-line bg-paper-2 p-6 sm:p-8">
          <img
            src="/logo.jpg"
            alt={t.denomination}
            width={508}
            height={528}
            className="mx-auto h-40 w-40 object-contain"
          />
          <p className="mt-6 text-center text-xs font-medium tracking-widest text-ink-soft uppercase">
            {h.anniversary}
          </p>
          <p className="mt-1 text-center font-display text-5xl tabular-nums text-dove-deep">{h.years}</p>
          <p className="mt-1 text-center text-sm text-ink-soft tabular-nums">{h.span}</p>
        </aside>
      </section>

      <section className="bg-dove-deep text-paper">
        <blockquote className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-xs font-medium tracking-widest text-foam uppercase">{h.verseRef}</p>
          <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">“{h.verse}”</p>
        </blockquote>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl">{h.factsTitle}</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
          {h.facts.map((fact) => (
            <li key={fact.t} className="bg-paper p-6">
              <p className="font-display text-4xl tabular-nums text-dove-deep">{fact.k}</p>
              <h3 className="mt-3 text-xl">{fact.t}</h3>
              <p className="mt-2 text-ink-soft">{fact.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl">{h.mapTitle}</h2>
            <p className="mt-4 text-ink-soft">{h.mapLead}</p>
            <p className="mt-6 font-medium">{t.campuses.manoName}</p>
            <p className="text-ink-soft">{t.campuses.manoAddress}</p>
            <p className="text-sm text-ink-soft">{t.campuses.manoArea}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={places.mano.maps}>
                {h.openMaps}
              </a>
              <a className="btn btn-line" href={places.mano.directions}>
                {h.route}
              </a>
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="text-xl">{h.secondTitle}</h3>
              <p className="mt-2 text-ink-soft">{h.secondLead}</p>
              <a className="btn btn-line mt-4" href={places.dos.listing}>
                {h.secondCta}
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-foam">
            <iframe
              title={h.mapFrame}
              src={places.mano.embed}
              className="h-96 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl">{h.socialTitle}</h2>
            <p className="mt-3 text-ink-soft">{h.socialLead}</p>
          </div>
          <Link to="/redes" className="btn btn-primary">
            {h.socialCta}
          </Link>
        </div>
      </section>
    </>
  );
}
