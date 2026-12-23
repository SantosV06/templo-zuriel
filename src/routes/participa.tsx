import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { areas, campuses, type Area, type Campus } from "@/lib/places";
import { joinAsVolunteer, subscribeToNews } from "@/lib/registry.functions";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/participa")({
  head: () =>
    pageMeta(
      "/participa",
      "Participar · Templo Zuriel",
      "Suscríbete a los avisos de Templo Zuriel o ofrece tu tiempo como voluntario.",
    ),
  component: Join,
});

function Join() {
  const { t } = useLocale();
  const j = t.join;

  return (
    <article className="pb-20">
      <PageIntro eyebrow={j.eyebrow} title={j.title} lead={j.lead} />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-2">
        <NewsForm />
        <VolunteerForm />
      </div>
    </article>
  );
}

function NewsForm() {
  const { t, locale } = useLocale();
  const j = t.join;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [campus, setCampus] = useState<Campus>("mano");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      const result = await subscribeToNews({ data: { name, email, campus, locale } });
      setMessage(result.already ? j.newsAlready : j.newsOk);
      if (!result.already) {
        setName("");
        setEmail("");
      }
    } catch (error) {
      setMessage(error instanceof Error && error.message === "invalid" ? j.invalid : j.fail);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-paper-2 p-6 sm:p-8">
      <h2 className="text-2xl">{j.newsTitle}</h2>
      <p className="mt-2 text-ink-soft">{j.newsLead}</p>
      <div className="mt-6 grid gap-4">
        <label className="field">
          <span>{j.name}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          <span>{j.email}</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" maxLength={160} autoComplete="email" />
        </label>
        <CampusField value={campus} onChange={setCampus} />
      </div>
      <button className="btn btn-primary mt-6" type="submit" disabled={pending}>
        {pending ? j.sending : j.sendNews}
      </button>
      {message ? <p className="mt-4 text-sm text-dove-deep">{message}</p> : null}
    </form>
  );
}

function VolunteerForm() {
  const { t } = useLocale();
  const j = t.join;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [campus, setCampus] = useState<Campus>("mano");
  const [area, setArea] = useState<Area>("acogida");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      await joinAsVolunteer({
        data: { name, email, phone, campus, area, note },
      });
      setMessage(j.volOk);
      setName("");
      setEmail("");
      setPhone("");
      setNote("");
    } catch (error) {
      setMessage(error instanceof Error && error.message === "invalid" ? j.invalid : j.fail);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line p-6 sm:p-8">
      <h2 className="text-2xl">{j.volTitle}</h2>
      <p className="mt-2 text-ink-soft">{j.volLead}</p>
      <div className="mt-6 grid gap-4">
        <label className="field">
          <span>{j.name}</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          <span>{j.email}</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" maxLength={160} autoComplete="email" />
        </label>
        <label className="field">
          <span>
            {j.phone} <span className="font-normal">· {j.phoneHint}</span>
          </span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} autoComplete="tel" inputMode="tel" />
        </label>
        <CampusField value={campus} onChange={setCampus} />
        <label className="field">
          <span>{j.area}</span>
          <select value={area} onChange={(e) => setArea(e.target.value as Area)}>
            {areas.map((key) => (
              <option key={key} value={key}>
                {j.areas[key]}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{j.note}</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            placeholder={j.noteHint}
          />
        </label>
      </div>
      <button className="btn btn-primary mt-6" type="submit" disabled={pending}>
        {pending ? j.sending : j.sendVol}
      </button>
      {message ? <p className="mt-4 text-sm text-dove-deep">{message}</p> : null}
    </form>
  );
}

function CampusField({
  value,
  onChange,
}: {
  value: Campus;
  onChange: (campus: Campus) => void;
}) {
  const { t } = useLocale();
  return (
    <label className="field">
      <span>{t.join.campus}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as Campus)}>
        {campuses.map((key) => (
          <option key={key} value={key}>
            {t.join.campuses[key]}
          </option>
        ))}
      </select>
    </label>
  );
}
