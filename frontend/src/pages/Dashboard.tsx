import { Link, Navigate, useOutletContext } from "react-router-dom";
import type { Session } from "../components/Layout";

const features = [
  {
    title: "Mon calendrier",
    text: "Retrouvez les dates de vos soins et des contrôles au peigne fin.",
    icon: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></>,
  },
  {
    title: "Mes rappels",
    text: "Choisissez quand recevoir un rappel avant chaque étape.",
    icon: <path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 9h18c0-3-3-3-3-9M10 21q2 2 4 0M12 2v1"/>,
  },
  {
    title: "Mon historique",
    text: "Consultez les soins déjà réalisés et vos notes après chaque contrôle.",
    icon: <path d="M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l4 2"/>,
  },
];

export default function Dashboard() {
  const { name } = useOutletContext<Session>();
  if (name === undefined) return <p role="status" className="py-20 text-center">Chargement de votre espace…</p>;
  if (!name) return <Navigate to="/connexion" replace />;

  return (
    <div className="min-h-[80vh] bg-linear-to-b from-[#eef8f6] to-white px-5 py-10 text-[#143b40] sm:py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold text-brand-700">Mon espace patient</p>
        <h1 className="mt-2 mb-8 text-4xl font-bold tracking-tight [overflow-wrap:anywhere] sm:text-5xl">Bonjour, {name} !</h1>
        <section className="flex items-center justify-between gap-6 overflow-hidden rounded-[2rem] bg-linear-to-br from-[#104649] to-[#207e77] p-7 text-white shadow-lg shadow-teal-900/10 sm:px-12 sm:py-10">
          <div className="max-w-lg">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-teal-50">
              <span className="size-2 rounded-full bg-teal-200"/>Bientôt disponible
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Votre tableau de bord</h2>
            <p className="mt-4 leading-7 text-teal-50">Nous préparons votre espace de suivi anti-poux. Vous pourrez bientôt y organiser vos soins et voir en un coup d’œil la prochaine étape.</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 280 220" className="hidden w-64 shrink-0 md:block">
            <circle cx="142" cy="111" r="105" fill="#ffffff0f"/>
            <g transform="rotate(-8 140 110)">
              <rect x="48" y="37" width="181" height="153" rx="19" fill="#f3fffb"/>
              <path d="M48 77V56q0-19 19-19h143q19 0 19 19v21Z" fill="#8fe0cc"/>
              <path d="M90 25v25m96-25v25" stroke="#154d50" strokeWidth="11" strokeLinecap="round"/>
              {[101,131,161].map(y => [78,117,156,195].map(x =>
                <rect key={x+y*1000} x={x-10} y={y-9} width="20" height="18" rx="5" fill={x===117 && y===131 ? "#25867e" : "#cfece6"}/>))}
            </g>
            <circle cx="211" cy="165" r="39" fill="#ffda90"/>
            <path d="m194 165 12 12 22-25" stroke="#155751" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <path d="M26 70v22M15 81h22m215-50v28m-14-14h28" stroke="#baf4e6" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        </section>
        <h2 className="mt-12 mb-5 text-2xl font-bold tracking-tight">À venir dans votre espace</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ title, text, icon }) => (
            <article key={title} className="rounded-3xl border border-[#dcece8] bg-white p-6 shadow-sm">
              <svg aria-hidden="true" className="mb-5 size-12 rounded-2xl bg-[#e5f6f1] p-3 text-brand-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <Link to="/" className="mt-8 inline-block font-semibold text-brand-700 hover:underline">← Retour à l’accueil</Link>
      </div>
    </div>
  );
}
