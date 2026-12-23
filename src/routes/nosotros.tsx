import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/nosotros")({
  head: () =>
    pageMeta(
      "/nosotros",
      "Nosotros · Templo Zuriel",
      "Templo Zuriel nació el 26 de agosto de 1988. Una iglesia de las Asambleas de Dios al servicio de San Miguelito.",
    ),
  component: About,
});

function About() {
  const { t } = useLocale();
  const a = t.about;

  return (
    <article className="pb-20">
      <PageIntro eyebrow={a.eyebrow} title={a.title} lead={a.lead} />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 text-lg text-ink-soft">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
          <p>{a.p3}</p>
        </div>
        <ul className="grid content-start gap-px overflow-hidden rounded-xl bg-line">
          {a.points.map((point) => (
            <li key={point.t} className="bg-paper-2 p-6">
              <h2 className="text-2xl">{point.t}</h2>
              <p className="mt-2 text-ink-soft">{point.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
