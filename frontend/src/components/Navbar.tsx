import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

function LogoIcon() {
  return (
    <img src="/logo.svg" width="38" height="38" alt="" aria-hidden="true" />
  );
}

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ name, onLogout }: { name: string | null | undefined; onLogout: () => void }) {
  const [error, setError] = useState(false);
  async function logout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
      });
      if (!response.ok && response.status !== 401) throw new Error();
      setError(false);
      onLogout();
    } catch {
      setError(true);
    }
  }
  return (
    <nav className="sticky top-0 z-10 flex flex-wrap items-center gap-y-3 border-b border-neutral-200 bg-white px-3 py-3 md:px-[max(5.5%,calc((100%-1160px)/2))] md:py-4">
      {/* Gauche : logo */}
      <div className="flex flex-1 justify-start">
        <Link to="/" className="flex items-center gap-2.5 transition-transform hover:translate-x-1">
          <LogoIcon />
          <span className="font-sans text-2xl font-extrabold tracking-[-0.04em] text-brand-700">
            Zero<span className="text-brand-600">Pou</span>
          </span>
        </Link>
      </div>

      {/* Milieu : liens */}
      <div className="order-last flex w-full justify-center gap-6 text-sm md:order-none md:w-auto md:text-base">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b-2 pb-0.5 font-medium transition-colors hover:text-brand-700 ${
                isActive
                  ? "border-brand-700 text-brand-700"
                  : "border-transparent text-neutral-700"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Droite : connexion / inscription */}
      <div className="flex flex-1 justify-end gap-2 max-sm:[&>a]:px-2 max-sm:[&>a]:text-xs max-[360px]:[&>a:first-child]:border-0 max-[360px]:[&>a:first-child]:px-0">
        {name ? (
          <div className="flex flex-wrap items-center justify-end gap-2 text-sm">
            <NavLink to="/dashboard" aria-label={`Tableau de bord de ${name}`}
              className="flex items-center gap-2 rounded-full border border-brand-300/60 bg-[#eff9f7] py-1 pr-3 pl-1 font-semibold text-brand-700 transition hover:bg-[#daf1eb] focus-visible:outline-2 aria-[current=page]:border-brand-600">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-brand-700 text-white">{Array.from(name)[0]?.toLocaleUpperCase("fr")}</span>
              <span className="max-w-16 truncate lg:max-w-32">{name}</span>
              <svg aria-hidden="true" className="hidden sm:block" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m6 3 5 5-5 5"/></svg>
            </NavLink>
            <button type="button" title="Déconnexion" className="cursor-pointer rounded-full border border-neutral-300 p-2.5 hover:text-brand-700" onClick={logout}>
              <span className="sr-only lg:not-sr-only">Déconnexion</span>
              <svg aria-hidden="true" className="lg:hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/></svg>
            </button>
            {error && <span role="alert">Déconnexion impossible.</span>}
          </div>
        ) : name === null && <>
        <Link
          to="/connexion"
          className="rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-800 transition hover:border-brand-700 hover:text-brand-700"
        >
          Connexion
        </Link>
        <Link
          to="/inscription"
          className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Inscription
        </Link>
        </>}
      </div>
    </nav>
  );
}
