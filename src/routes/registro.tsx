import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { PageIntro } from "@/components/shell";
import { useLocale } from "@/lib/i18n";
import {
  addEvent,
  addStaff,
  beginLogin,
  confirmTotp,
  createFirstAdmin,
  forgotPassword,
  listEvents,
  listStaff,
  logoutOffice,
  officeGate,
  removeEvent,
  requestAccess,
  setStaffStatus,
  type ChurchEvent,
} from "@/lib/office.functions";
import type { OfficeUser, StaffRow } from "@/lib/office-types";
import { statuses, type VolunteerStatus } from "@/lib/places";
import {
  listRegistry,
  removeRegistryRow,
  setVolunteerStatus,
  type SubscriptionRow,
  type VolunteerRow,
} from "@/lib/registry.functions";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/registro")({
  head: () =>
    pageMeta(
      "/registro",
      "Registro · Templo Zuriel",
      "Oficina de Templo Zuriel. El registro de voluntarios se abre con usuario, contraseña y verificación.",
      false,
    ),
  component: Registry,
});

type Phase =
  | { name: "boot" }
  | { name: "login"; needsAdmin: boolean }
  | { name: "enroll"; challenge: string; qr: string; secret: string }
  | { name: "totp"; challenge: string }
  | { name: "office"; user: OfficeUser };

function Registry() {
  const { t } = useLocale();
  const o = t.office;
  const [phase, setPhase] = useState<Phase>({ name: "boot" });
  const [mode, setMode] = useState<"login" | "request" | "forgot">("login");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  function explain(error: unknown) {
    const code = error instanceof Error ? error.message : "";
    const map: Record<string, string> = {
      invalid: t.join.invalid,
      bad: o.bad,
      pending: o.pending,
      locked: o.locked,
      expired: o.expired,
      code: o.codeBad,
      taken: o.taken,
      exists: o.taken,
      setup: o.setupLead,
      unauthorized: o.expired,
      forbidden: o.pending,
      self: o.bad,
    };
    return map[code] ?? t.join.fail;
  }

  async function refresh() {
    const gate = await officeGate();
    if (gate.user) setPhase({ name: "office", user: gate.user });
    else setPhase({ name: "login", needsAdmin: gate.needsAdmin });
  }

  useEffect(() => {
    void refresh().catch(() => setPhase({ name: "login", needsAdmin: false }));
  }, []);

  async function onLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const result = await beginLogin({
        data: {
          username: String(form.get("username") ?? ""),
          password: String(form.get("password") ?? ""),
        },
      });
      if (result.step === "enroll") {
        setPhase({ name: "enroll", challenge: result.challenge, qr: result.qr, secret: result.secret });
      } else {
        setPhase({ name: "totp", challenge: result.challenge });
      }
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setPending(false);
    }
  }

  async function onSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const result = await createFirstAdmin({
        data: {
          username: String(form.get("username") ?? ""),
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
        },
      });
      setPhase({ name: "enroll", challenge: result.challenge, qr: result.qr, secret: result.secret });
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setPending(false);
    }
  }

  async function onCode(event: FormEvent<HTMLFormElement>, purpose: "enroll" | "totp", challenge: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      await confirmTotp({
        data: { challenge, purpose, code: String(form.get("code") ?? "") },
      });
      await refresh();
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setPending(false);
    }
  }

  async function onRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    setPending(true);
    setMessage("");
    try {
      await requestAccess({
        data: {
          username: String(form.get("username") ?? ""),
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
        },
      });
      setMessage(o.requestOk);
      formEl.reset();
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setPending(false);
    }
  }

  async function onForgot(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const result = await forgotPassword({ data: { email: String(form.get("email") ?? "") } });
      if (!result.ok && result.mail === "unconfigured") setMessage(o.unconfigured);
      else if (!result.ok) setMessage(o.failed);
      else setMessage(o.sent);
    } catch (error) {
      setMessage(explain(error));
    } finally {
      setPending(false);
    }
  }

  if (phase.name === "boot") {
    return (
      <article className="pb-20">
        <PageIntro eyebrow={t.registry.eyebrow} title={t.registry.title} lead={t.registry.loading} />
      </article>
    );
  }

  if (phase.name === "office") {
    return <Desk user={phase.user} onLeave={() => void refresh()} />;
  }

  return (
    <article className="pb-20">
      <PageIntro eyebrow={t.registry.eyebrow} title={t.registry.title} lead={o.loginLead} />
      <div className="mx-auto max-w-lg px-5">
        {phase.name === "enroll" ? (
          <form onSubmit={(event) => void onCode(event, "enroll", phase.challenge)} className="rounded-xl border border-line p-6">
            <p className="text-ink-soft">{o.enrollLead}</p>
            <img src={phase.qr} alt="" className="mx-auto mt-4 h-52 w-52" />
            <p className="mt-3 break-all text-center text-sm text-ink-soft">
              {o.secret}: {phase.secret}
            </p>
            <label className="field mt-4">
              <span>{o.code}</span>
              <input name="code" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9 ]{6,8}" />
            </label>
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.confirm}
            </button>
          </form>
        ) : null}

        {phase.name === "totp" ? (
          <form onSubmit={(event) => void onCode(event, "totp", phase.challenge)} className="rounded-xl border border-line p-6">
            <label className="field">
              <span>{o.code}</span>
              <input name="code" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9 ]{6,8}" />
            </label>
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.confirm}
            </button>
          </form>
        ) : null}

        {phase.name === "login" && phase.needsAdmin ? (
          <form onSubmit={onSetup} className="rounded-xl border border-line p-6">
            <h2 className="text-2xl">{o.setupTitle}</h2>
            <p className="mt-2 text-ink-soft">{o.setupLead}</p>
            <AccountFields />
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.create}
            </button>
          </form>
        ) : null}

        {phase.name === "login" && !phase.needsAdmin && mode === "login" ? (
          <form onSubmit={onLogin} className="rounded-xl border border-line p-6">
            <label className="field">
              <span>{o.username}</span>
              <input name="username" autoComplete="username" required minLength={3} />
            </label>
            <label className="field mt-4">
              <span>{o.password}</span>
              <input name="password" type="password" autoComplete="current-password" required minLength={8} />
            </label>
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.enter}
            </button>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <button type="button" className="text-dove-deep" onClick={() => { setMode("forgot"); setMessage(""); }}>
                {o.forgot}
              </button>
              <button type="button" className="text-dove-deep" onClick={() => { setMode("request"); setMessage(""); }}>
                {o.request}
              </button>
            </div>
          </form>
        ) : null}

        {phase.name === "login" && !phase.needsAdmin && mode === "request" ? (
          <form onSubmit={onRequest} className="rounded-xl border border-line p-6">
            <h2 className="text-2xl">{o.request}</h2>
            <p className="mt-2 text-ink-soft">{o.requestLead}</p>
            <AccountFields />
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.request}
            </button>
            <button type="button" className="mt-4 block text-sm text-dove-deep" onClick={() => setMode("login")}>
              {o.back}
            </button>
          </form>
        ) : null}

        {phase.name === "login" && !phase.needsAdmin && mode === "forgot" ? (
          <form onSubmit={onForgot} className="rounded-xl border border-line p-6">
            <h2 className="text-2xl">{o.forgot}</h2>
            <label className="field mt-4">
              <span>{o.email}</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <button className="btn btn-primary mt-4" disabled={pending} type="submit">
              {pending ? o.working : o.save}
            </button>
            <button type="button" className="mt-4 block text-sm text-dove-deep" onClick={() => setMode("login")}>
              {o.back}
            </button>
          </form>
        ) : null}

        {message ? <p className="mt-4 text-sm text-dove-deep">{message}</p> : null}
      </div>
    </article>
  );
}

function AccountFields() {
  const { t } = useLocale();
  const o = t.office;
  return (
    <div className="mt-4 grid gap-4">
      <label className="field">
        <span>{o.username}</span>
        <input name="username" autoComplete="username" required minLength={3} maxLength={32} />
      </label>
      <label className="field">
        <span>{o.email}</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span>{o.password}</span>
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
    </div>
  );
}

function Desk({ user, onLeave }: { user: OfficeUser; onLeave: () => void }) {
  const { t } = useLocale();
  const o = t.office;
  const r = t.registry;
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [news, setNews] = useState<SubscriptionRow[]>([]);
  const [vols, setVols] = useState<VolunteerRow[]>([]);
  const [staff, setStaff] = useState<StaffRow[]>([]);
  const [note, setNote] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function load() {
    const [nextEvents, registry] = await Promise.all([listEvents(), listRegistry()]);
    setEvents(nextEvents);
    setNews(registry.subscriptions);
    setVols(registry.volunteers);
    if (user.role === "admin") setStaff(await listStaff());
  }

  useEffect(() => {
    void load().catch(() => setNote(r.fail));
  }, []);

  async function onEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    setNote("");
    try {
      await addEvent({
        data: {
          title: String(form.get("title") ?? ""),
          eventDate: String(form.get("eventDate") ?? ""),
          timeLabel: String(form.get("timeLabel") ?? ""),
          place: String(form.get("place") ?? ""),
          details: String(form.get("details") ?? ""),
        },
      });
      formEl.reset();
      await load();
    } catch {
      setNote(t.join.fail);
    }
  }

  async function onAddUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    setNote("");
    try {
      await addStaff({
        data: {
          username: String(form.get("username") ?? ""),
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
          role: String(form.get("role") ?? "staff") === "admin" ? "admin" : "staff",
        },
      });
      formEl.reset();
      await load();
    } catch (error) {
      setNote(error instanceof Error && error.message === "taken" ? o.taken : t.join.fail);
    }
  }

  return (
    <article className="pb-20">
      <PageIntro eyebrow={r.eyebrow} title={r.title} lead={r.lead} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-ink-soft">
            {user.username} · {user.role === "admin" ? o.admin : o.staff}
          </p>
          <button
            type="button"
            className="btn btn-line"
            onClick={() => {
              void logoutOffice().then(onLeave);
            }}
          >
            {o.logout}
          </button>
        </div>

        <section className="rounded-xl border border-line p-5">
          <h2 className="text-2xl">{o.events}</h2>
          <form onSubmit={onEvent} className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="field sm:col-span-2">
              <span>{o.eventTitle}</span>
              <input name="title" required minLength={2} maxLength={120} />
            </label>
            <label className="field">
              <span>{o.date}</span>
              <input name="eventDate" type="date" required />
            </label>
            <label className="field">
              <span>{o.time}</span>
              <input name="timeLabel" maxLength={40} />
            </label>
            <label className="field">
              <span>{o.place}</span>
              <input name="place" maxLength={120} />
            </label>
            <label className="field">
              <span>{o.details}</span>
              <input name="details" maxLength={500} />
            </label>
            <button className="btn btn-primary sm:col-span-2" type="submit">
              {o.addEvent}
            </button>
          </form>
          <ul className="mt-4 grid gap-2">
            {events.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <span>
                  <span className="font-medium">{item.title}</span>
                  <span className="ml-2 text-sm text-ink-soft tabular-nums">
                    {item.eventDate} {item.timeLabel}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => {
                    void removeEvent({ data: { id: item.id } }).then(load);
                  }}
                >
                  {r.remove}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">
            {r.news} <span className="text-base text-ink-soft tabular-nums">{news.length}</span>
          </h2>
          {news.length === 0 ? <p className="mt-3 text-ink-soft">{r.emptyNews}</p> : null}
          <ul className="mt-3 grid gap-3">
            {news.map((row) => (
              <li key={row.id} className="rounded-xl border border-line p-4">
                <p className="font-medium">{row.name}</p>
                <p className="break-all text-ink-soft">{row.email}</p>
                {row.mailStatus === "baja" || row.mailStatus === "rebote" || row.mailStatus === "queja" ? (
                  <p className="mt-1 text-sm text-dove-deep">{r.mail[row.mailStatus]}</p>
                ) : null}
                <button type="button" className="btn btn-line mt-3" onClick={() => setPendingId(`s-${row.id}`)}>
                  {r.remove}
                </button>
                {pendingId === `s-${row.id}` ? (
                  <button
                    type="button"
                    className="btn btn-primary mt-3 ml-2"
                    onClick={() => {
                      void removeRegistryRow({ data: { kind: "subscription", id: row.id } }).then(load);
                      setPendingId(null);
                    }}
                  >
                    {r.yes}
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl">
            {r.vols} <span className="text-base text-ink-soft tabular-nums">{vols.length}</span>
          </h2>
          {vols.length === 0 ? <p className="mt-3 text-ink-soft">{r.emptyVols}</p> : null}
          <ul className="mt-3 grid gap-3">
            {vols.map((row) => (
              <li key={row.id} className="rounded-xl border border-line p-4">
                <p className="font-medium">{row.name}</p>
                <p className="break-all text-ink-soft">{row.email}</p>
                {row.phone ? <p className="text-sm text-ink-soft">{row.phone}</p> : null}
                <p className="mt-1 text-sm">
                  {t.join.campuses[row.campus as keyof typeof t.join.campuses] ?? row.campus}
                  {" · "}
                  {t.join.areas[row.area as keyof typeof t.join.areas] ?? row.area}
                </p>
                {row.note ? <p className="mt-2 text-sm">{row.note}</p> : null}
                <label className="field mt-3 max-w-xs">
                  <span>{r.status}</span>
                  <select
                    value={row.status}
                    onChange={(event) => {
                      const status = event.target.value as VolunteerStatus;
                      setVols((rows) => rows.map((item) => (item.id === row.id ? { ...item, status } : item)));
                      void setVolunteerStatus({ data: { id: row.id, status } });
                    }}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {r.statuses[status]}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" className="btn btn-line mt-3" onClick={() => setPendingId(`v-${row.id}`)}>
                  {r.remove}
                </button>
                {pendingId === `v-${row.id}` ? (
                  <button
                    type="button"
                    className="btn btn-primary mt-3 ml-2"
                    onClick={() => {
                      void removeRegistryRow({ data: { kind: "volunteer", id: row.id } }).then(load);
                      setPendingId(null);
                    }}
                  >
                    {r.yes}
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        {user.role === "admin" ? (
          <section className="rounded-xl border border-line p-5">
            <h2 className="text-2xl">{o.users}</h2>
            <form onSubmit={onAddUser} className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="field">
                <span>{o.username}</span>
                <input name="username" required minLength={3} maxLength={32} />
              </label>
              <label className="field">
                <span>{o.email}</span>
                <input name="email" type="email" required />
              </label>
              <label className="field">
                <span>{o.password}</span>
                <input name="password" type="password" required minLength={8} />
              </label>
              <label className="field">
                <span>{o.role}</span>
                <select name="role" defaultValue="staff">
                  <option value="staff">{o.staff}</option>
                  <option value="admin">{o.admin}</option>
                </select>
              </label>
              <button className="btn btn-primary sm:col-span-2" type="submit">
                {o.addUser}
              </button>
            </form>
            <ul className="mt-4 grid gap-3">
              {staff.map((member) => (
                <li key={member.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <span>
                    <span className="font-medium">{member.username}</span>
                    <span className="ml-2 text-sm text-ink-soft">{member.email}</span>
                    <span className="ml-2 text-sm">
                      {member.role === "admin" ? o.admin : o.staff} · {statusLabel(member.status, o)}
                    </span>
                  </span>
                  <span className="flex gap-2">
                    {member.status !== "active" ? (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                          void setStaffStatus({ data: { id: member.id, status: "active" } }).then(load);
                        }}
                      >
                        {member.status === "pending" ? o.approve : o.enable}
                      </button>
                    ) : member.id === user.id ? null : (
                      <button
                        type="button"
                        className="btn btn-line"
                        onClick={() => {
                          void setStaffStatus({ data: { id: member.id, status: "disabled" } }).then(load);
                        }}
                      >
                        {o.disable}
                      </button>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {note ? <p className="text-sm text-dove-deep">{note}</p> : null}
      </div>
    </article>
  );
}

function statusLabel(status: string, o: ReturnType<typeof useLocale>["t"]["office"]) {
  if (status === "active") return o.active;
  if (status === "pending") return o.pendingStatus;
  return o.disabled;
}
