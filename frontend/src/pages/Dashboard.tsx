import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useOutletContext } from "react-router-dom";
import type { Session } from "../components/Layout";
import PlanSetup from "./PlanSetup";
import "./Dashboard.css";

type Step = { day: number; title: string; detail: string; date: string; available: boolean; done: boolean };
type Plan = { product: string; ingredient: string; start: string; version: string; steps: Step[] };
type State = { today: string; plan: Plan | null };
const format = (date: string) => new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" });

export default function Dashboard() {
  const { name } = useOutletContext<Session>();
  const [data, setData] = useState<State>();
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const sequence = useRef(0);

  const request = useCallback(async (path = "", body?: unknown, signal?: AbortSignal) => {
    const id = ++sequence.current;

    try {
      const response = await fetch("/api/plan" + path, body === undefined ? { signal } : {
        method: path === "/step" ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
      });
      if (id !== sequence.current) return;
      if (response.status === 401) { setExpired(true); return; }
      if (!response.ok) {
        setError(response.status === 409 ? "Votre suivi a changé. Actualisez le calendrier." :
          response.status === 400 ? "Vérifiez les dates et les réponses du questionnaire." : "Le suivi est indisponible pour le moment.");
        return;
      }
      const result = await response.json();
      if (id === sequence.current) {
        setError("");
        setData(result);
      }
    } catch {
      if (!signal?.aborted && id === sequence.current) setError("Impossible de joindre le serveur.");
    } finally {
      if (body !== undefined) setBusy(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (name) void request("", undefined, controller.signal);
    return () => controller.abort();
  }, [name, request]);

  function save(path: string, body: unknown) {
    setBusy(true);
    void request(path, body);
  }

  useEffect(() => {
    if (!data || busy || error) return;
    const refresh = () => {
      const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(new Date());
      if (today !== data.today && !document.hidden) void request();
    };
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => { clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, [data, busy, error, request]);

  if (name === null || expired) return <Navigate to="/connexion" replace/>;
  const plan = data?.plan;
  const count = plan?.steps.filter(s => s.done).length ?? 0;
  const next = plan?.steps.find(s => !s.done && s.date >= (data?.today ?? ""));
  return <div className="care">
    <div className="mx-auto max-w-3xl">
      <header className="flex items-center justify-between gap-4">
        <div>
          <div className="plan-caption">Mon espace patient</div>
          <h1 className="my-3 text-3xl font-bold tracking-tight wrap-anywhere sm:text-5xl">{name ? `Bonjour, ${name} !` : "Mon suivi"}</h1>
          {data && <p>{plan ? `${plan.product} · ${plan.ingredient} · Début le ${format(plan.start)}` : "Quelques questions pour préparer votre calendrier anti-poux."}</p>}
        </div>
        <svg aria-hidden="true" viewBox="0 0 128 112" className="hidden w-32 shrink-0 sm:block">
          <circle cx="64" cy="56" r="55" fill="#d0eee6"/>
          <g transform="rotate(-9 64 56)">
            <rect x="22" y="21" width="82" height="75" rx="12" fill="white"/>
            <path d="M22 43V33q0-12 12-12h58q12 0 12 12v10" fill="#46a399"/>
            <path d="M43 15v14m39-14v14" stroke="#154d50" strokeWidth="6" strokeLinecap="round"/>
            <path d="M39 59h47M39 76h22" stroke="#bce3db" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 20"/>
          </g>
          <circle cx="97" cy="81" r="21" fill="#ffda90"/>
          <path d="m88 81 6 6 12-13" stroke="#155751" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </header>
      {error && <div role="alert" className="mt-5 rounded-xl bg-amber-50 p-4">{error} <button className="underline" onClick={() => request()}>Actualiser</button></div>}
      {!data && !error && <p role="status">Chargement…</p>}
      {data && !plan && <PlanSetup today={data.today} busy={busy} start={input => save("", input)}/>}
      {plan && <section className="plan-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="plan-caption">Mon calendrier</span>
          <span aria-live="polite">{count} / {plan.steps.length} étapes cochées</span>
        </div>
        <progress className="my-4 w-full" aria-label="Étapes cochées" max={plan.steps.length} value={count}/>
        <h2>{count === plan.steps.length ? "Suivi terminé" : next ? (next.available ? "Aujourd’hui" : "Prochaine étape le " + format(next.date)) : "Les dates prévues sont passées"}</h2>
        <ol>{plan.steps.map(s => <li key={s.day} className={s.done ? "checked" : s === next ? "current" : ""}>
          <div className="day">J{s.day}</div>
          <div className="flex-1">
            <div className="text-sm text-brand-700">{format(s.date)} · {s.done ? "Validé" : !s.available ? "À venir" : s.date === data?.today ? "Aujourd’hui" : "Date passée"}</div>
            <h3 className="my-1 text-lg font-bold">{s.title}</h3>
            <p>{s.detail}</p>
            {s.available && <label className="mt-3 inline-flex cursor-pointer items-center gap-2 font-semibold text-brand-700">
              <input type="checkbox" checked={s.done} disabled={busy} aria-label={s.title} onChange={() => save("/step", { day: s.day, done: !s.done, version: plan.version })}/>
              {s.done ? "Étape effectuée" : "J’ai effectué cette étape"}
            </label>}
          </div>
        </li>)}</ol>
        <p className="mt-5">Les dates suivent l’heure de Paris. Cochez uniquement les soins réalisés. La notice de votre produit reste la référence.</p>
        <button className="mt-5 underline underline-offset-4" disabled={busy} onClick={() => {
          if (window.confirm("Effacer ce calendrier et ses validations pour recommencer le questionnaire ?")) save("/reset", plan.version);
        }}>Recommencer le questionnaire</button>
      </section>}
    </div>
  </div>;
}
