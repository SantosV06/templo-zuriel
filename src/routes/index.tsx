import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { dailyVerse, dailyVideo } from "@/lib/daily";
import { places } from "@/lib/places";
import { listEvents, type ChurchEvent } from "@/lib/office.functions";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const meta = pageMeta(
      "/",
      "Templo Zuriel · Asambleas de Dios",
      "Templo Zuriel de las Asambleas de Dios, nacido el 26 de agosto de 1988. Cuya roca es solo Dios. San Miguelito, Panamá.",
    );
    return {
      ...meta,
      links: [...meta.links, { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Church",
            name: "Templo Zuriel",
            alternateName: "Templo Zuriel de las Asambleas de Dios",
            url: "https://templozuriel.com/",
            foundingDate: "1988-08-26",
            slogan: "Cuya roca es solo Dios",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Calle Principal, Cerro Batea",
              addressLocality: "San Miguelito",
              addressCountry: "PA",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 9.062109,
              longitude: -79.493787,
            },
            sameAs: [
              "https://www.facebook.com/share/19zXty6AZo/",
              "https://www.instagram.com/templo_zuriel_panama",
              "https://www.youtube.com/@templozuriel",
            ],
          }),
        },
      ],
    };
  },
  component: Home,
});

function Home() {
  const { t, locale } = useLocale();
  const h = t.home;
  const verse = dailyVerse();
  const video = dailyVideo();
  const [events, setEvents] = useState<ChurchEvent[]>([]);

  useEffect(() => {
    void listEvents()
      .then(setEvents)
      .catch(() => setEvents([]));
  }, []);

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-16">
        <p className="text-xs font-medium tracking-widest text-dove uppercase">{h.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] sm:text-7xl">{t.brand}</h1>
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
      </section>

      <section className="bg-dove-deep text-paper">
        <blockquote className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-xs font-medium tracking-widest text-foam uppercase">{verse.ref[locale]}</p>
          <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">“{verse.text[locale]}”</p>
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
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl">{h.eventsTitle}</h2>
          {events.length === 0 ? (
            <p className="mt-4 text-ink-soft">{h.eventsEmpty}</p>
          ) : (
            <ul className="mt-6 grid gap-3">
              {events.map((event) => (
                <li key={event.id} className="rounded-xl border border-line p-5">
                  <p className="text-sm text-ink-soft tabular-nums">
                    {event.eventDate}
                    {event.timeLabel ? ` · ${event.timeLabel}` : ""}
                  </p>
                  <h3 className="mt-1 text-2xl">{event.title}</h3>
                  {event.place ? <p className="mt-1">{event.place}</p> : null}
                  {event.details ? <p className="mt-2 text-ink-soft">{event.details}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl">{h.videoTitle}</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">{h.videoLead}</p>
          <p className="mt-2 font-medium">{video.title}</p>
          <div className="mt-6 overflow-hidden rounded-xl border border-line bg-ink">
            <iframe
              title={video.title}
              src={`https://www.youtube-nocookie.com/embed/${video.id}`}
              className="aspect-video w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <a className="btn btn-line mt-4" href={`https://www.youtube.com/watch?v=${video.id}`}>
            {h.watch}
          </a>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl">{h.mapTitle}</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">{h.mapLead}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <MapCard
              name={t.campuses.manoName}
              address={t.campuses.manoAddress}
              area={t.campuses.manoArea}
              embed={places.mano.embed}
              frame={h.mapFrame}
              maps={places.mano.maps}
              directions={places.mano.directions}
              openLabel={h.openMaps}
              routeLabel={h.route}
            />
            <MapCard
              name={h.secondTitle}
              address={t.campuses.dosAddress}
              area={t.campuses.dosArea}
              embed={places.dos.embed}
              frame={h.secondTitle}
              maps={places.dos.maps}
              directions={places.dos.listing}
              openLabel={h.openMaps}
              routeLabel={h.secondCta}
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

function MapCard({
  name,
  address,
  area,
  embed,
  frame,
  maps,
  directions,
  openLabel,
  routeLabel,
}: {
  name: string;
  address: string;
  area: string;
  embed: string;
  frame: string;
  maps: string;
  directions: string;
  openLabel: string;
  routeLabel: string;
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-paper">
      <iframe
        title={frame}
        src={embed}
        className="h-72 w-full bg-foam"
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="p-5">
        <h3 className="text-2xl">{name}</h3>
        <p className="mt-1 font-medium">{address}</p>
        <p className="text-sm text-ink-soft">{area}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={maps}>
            {openLabel}
          </a>
          <a className="btn btn-line" href={directions}>
            {routeLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
