import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import { statuses, type VolunteerStatus } from "@/lib/places";
import {
  listRegistry,
  removeRegistryRow,
  setVolunteerStatus,
  type SubscriptionRow,
  type VolunteerRow,
} from "@/lib/registry.functions";

export const Route = createFileRoute("/registro")({ component: Registry });

function Registry() {
  const { t } = useLocale();
  const r = t.registry;
  const [news, setNews] = useState<SubscriptionRow[]>([]);
  const [vols, setVols] = useState<VolunteerRow[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function load() {
    setState("loading");
    try {
      const data = await listRegistry();
      setNews(data.subscriptions);
      setVols(data.volunteers);
      setState("ready");
    } catch {
      setState("error");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function changeStatus(id: number, status: VolunteerStatus) {
    setVols((rows) => rows.map((row) => (row.id === id ? { ...row, status } : row)));
    try {
      await setVolunteerStatus({ data: { id, status } });
    } catch {
      void load();
    }
  }

  async function remove(kind: "subscription" | "volunteer", id: number) {
    try {
      await removeRegistryRow({ data: { kind, id } });
      if (kind === "subscription") setNews((rows) => rows.filter((row) => row.id !== id));
      else setVols((rows) => rows.filter((row) => row.id !== id));
      setPendingId(null);
    } catch {
      setState("error");
    }
  }

  return (
    <article className="pb-20">
      <PageIntro eyebrow={r.eyebrow} title={r.title} lead={r.lead} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5">
        {state === "loading" ? <p className="text-ink-soft">{r.loading}</p> : null}
        {state === "error" ? <p className="text-dove-deep">{r.fail}</p> : null}

        <section>
          <h2 className="text-2xl">
            {r.news}{" "}
            <span className="text-base text-ink-soft tabular-nums">
              {news.length} {r.count}
            </span>
          </h2>
          {state === "ready" && news.length === 0 ? (
            <p className="mt-4 text-ink-soft">{r.emptyNews}</p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {news.map((row) => (
                <li key={row.id} className="rounded-xl border border-line p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">{row.name}</p>
                    <p className="text-sm text-ink-soft tabular-nums">{formatWhen(row.createdAt)}</p>
                  </div>
                  <p className="mt-1 break-all text-ink-soft">{row.email}</p>
                  <p className="mt-1 text-sm">{t.join.campuses[row.campus as keyof typeof t.join.campuses] ?? row.campus}</p>
                  <ConfirmRemove
                    id={`s-${row.id}`}
                    pendingId={pendingId}
                    setPendingId={setPendingId}
                    onRemove={() => remove("subscription", row.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="text-2xl">
            {r.vols}{" "}
            <span className="text-base text-ink-soft tabular-nums">
              {vols.length} {r.count}
            </span>
          </h2>
          {state === "ready" && vols.length === 0 ? (
            <p className="mt-4 text-ink-soft">{r.emptyVols}</p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {vols.map((row) => (
                <li key={row.id} className="rounded-xl border border-line p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">{row.name}</p>
                    <p className="text-sm text-ink-soft tabular-nums">{formatWhen(row.createdAt)}</p>
                  </div>
                  <p className="mt-1 break-all text-ink-soft">{row.email}</p>
                  {row.phone ? <p className="text-sm text-ink-soft">{row.phone}</p> : null}
                  <p className="mt-1 text-sm">
                    {t.join.campuses[row.campus as keyof typeof t.join.campuses] ?? row.campus}
                    <span className="mx-2 text-line">/</span>
                    {t.join.areas[row.area as keyof typeof t.join.areas] ?? row.area}
                  </p>
                  {row.note ? <p className="mt-2 text-sm">{row.note}</p> : null}
                  <label className="field mt-4 max-w-xs">
                    <span>{r.status}</span>
                    <select
                      value={row.status}
                      onChange={(event) =>
                        void changeStatus(row.id, event.target.value as VolunteerStatus)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {r.statuses[status]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <ConfirmRemove
                    id={`v-${row.id}`}
                    pendingId={pendingId}
                    setPendingId={setPendingId}
                    onRemove={() => remove("volunteer", row.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </article>
  );
}

function ConfirmRemove({
  id,
  pendingId,
  setPendingId,
  onRemove,
}: {
  id: string;
  pendingId: string | null;
  setPendingId: (id: string | null) => void;
  onRemove: () => void;
}) {
  const { t } = useLocale();
  const open = pendingId === id;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {open ? <p className="text-sm">{t.registry.confirm}</p> : null}
      {open ? (
        <>
          <button type="button" className="btn btn-primary" onClick={onRemove}>
            {t.registry.yes}
          </button>
          <button type="button" className="btn btn-line" onClick={() => setPendingId(null)}>
            {t.registry.no}
          </button>
        </>
      ) : (
        <button type="button" className="btn btn-line" onClick={() => setPendingId(id)}>
          {t.registry.remove}
        </button>
      )}
    </div>
  );
}

function formatWhen(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 16);
  return new Intl.DateTimeFormat("es-PA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
