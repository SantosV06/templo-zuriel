import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { places } from "@/lib/places";

export const Route = createFileRoute("/sedes")({ component: Campuses });

function Campuses() {
  const { t } = useLocale();
  const c = t.campuses;

  return (
    <article className="pb-20">
      <PageIntro eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <div className="mx-auto grid max-w-6xl gap-8 px-5">
        <section className="grid gap-6 overflow-hidden rounded-xl border border-line lg:grid-cols-2">
          <div className="p-6 sm:p-8">
            <h2 className="text-3xl">{c.manoName}</h2>
            <p className="mt-3 font-medium">{c.manoAddress}</p>
            <p className="text-ink-soft">{c.manoArea}</p>
            <p className="mt-4 text-ink-soft">{c.manoNote}</p>
            <p className="mt-3 text-sm text-ink-soft tabular-nums">{places.mano.plusCode}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={places.mano.maps}>
                {t.home.openMaps}
              </a>
              <a className="btn btn-line" href={places.mano.directions}>
                {t.home.route}
              </a>
            </div>
          </div>
          <iframe
            title={t.home.mapFrame}
            src={places.mano.embed}
            className="h-80 w-full bg-foam lg:h-full lg:min-h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        <section className="grid gap-6 overflow-hidden rounded-xl border border-line lg:grid-cols-2">
          <div className="p-6 sm:p-8">
            <h2 className="text-3xl">{c.dosName}</h2>
            <p className="mt-3 font-medium">{c.dosAddress}</p>
            <p className="text-ink-soft">{c.dosArea}</p>
            <p className="mt-4 text-ink-soft">{c.dosNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={places.dos.listing}>
                {c.listing}
              </a>
              <a className="btn btn-line" href={places.dos.maps}>
                {t.home.openMaps}
              </a>
            </div>
          </div>
          <div className="flex min-h-64 flex-col justify-end bg-dove-deep p-6 text-paper sm:p-8">
            <p className="text-xs font-medium tracking-widest text-foam uppercase">{c.frame}</p>
            <p className="mt-3 font-display text-3xl">{c.dosName}</p>
            <p className="mt-3 max-w-sm text-foam">{c.dosNote}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
