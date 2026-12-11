import { NavLink, Link } from "react-router-dom";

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

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 flex items-center border-b border-neutral-200 bg-white px-8 py-3">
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
      <div className="flex gap-6">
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
      <div className="flex flex-1 justify-end gap-3">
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
      </div>
    </nav>
  );
}
