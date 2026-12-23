import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { places } from "@/lib/places";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/redes")({
  head: () =>
    pageMeta(
      "/redes",
      "Redes · Templo Zuriel",
      "Facebook, Instagram y YouTube de Templo Zuriel Panamá, y los mapas de sus dos sedes.",
    ),
  component: Social,
});

function Social() {
  const { t } = useLocale();
  const s = t.social;
  const items = [
    { href: places.socials.facebook, title: s.facebook, detail: s.facebookD },
    { href: places.socials.instagram, title: s.instagram, detail: s.instagramD },
    { href: places.socials.youtube, title: s.youtube, detail: s.youtubeD },
    { href: places.mano.maps, title: s.mano, detail: s.manoD },
    { href: places.dos.listing, title: s.dos, detail: s.dosD },
  ];

  return (
    <article className="pb-20">
      <PageIntro eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <ul className="mx-auto grid max-w-6xl gap-4 px-5">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5 transition-colors hover:bg-paper-2 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <span>
                <span className="block font-display text-2xl">{item.title}</span>
                <span className="mt-1 block text-ink-soft">{item.detail}</span>
              </span>
              <span className="btn btn-primary shrink-0">{s.open}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
