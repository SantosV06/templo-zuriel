import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { resetPassword } from "@/lib/office.functions";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/recuperar")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  head: () =>
    pageMeta(
      "/recuperar",
      "Recuperar acceso · Templo Zuriel",
      "Restablece la contraseña de la oficina de Templo Zuriel.",
      false,
    ),
  component: Recover,
});

function Recover() {
  const { t } = useLocale();
  const o = t.office;
  const { token } = Route.useSearch();
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      await resetPassword({
        data: { token, password: String(form.get("password") ?? "") },
      });
      setDone(true);
    } catch {
      setMessage(o.expired);
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="pb-20">
      <PageIntro eyebrow={t.registry.eyebrow} title={o.resetTitle} lead={o.resetLead} />
      <div className="mx-auto max-w-lg px-5">
        {done ? (
          <p>
            {o.resetOk}{" "}
            <Link to="/registro" className="text-dove-deep">
              {o.back}
            </Link>
          </p>
        ) : (
          <form onSubmit={onSubmit} className="rounded-xl border border-line p-6">
            <label className="field">
              <span>{o.password}</span>
              <input name="password" type="password" autoComplete="new-password" required minLength={8} />
            </label>
            <button className="btn btn-primary mt-4" type="submit" disabled={pending || token.length < 20}>
              {pending ? o.working : o.save}
            </button>
            {message ? <p className="mt-4 text-sm text-dove-deep">{message}</p> : null}
          </form>
        )}
      </div>
    </article>
  );
}
