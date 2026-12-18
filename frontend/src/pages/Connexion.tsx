import type { Session } from "../components/Layout";
import { useState, type FormEvent } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

export default function Connexion() {
  const navigate = useNavigate();
  const { setName } = useOutletContext<Session>();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (!response.ok) {
        setError(response.status === 401 ? "E-mail ou mot de passe incorrect." : "Connexion impossible. Réessayez.");
        return;
      }
      setName((await response.json()).prenom);
      navigate("/", { replace: true });
    } catch {
      setError("Le serveur ne répond pas.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Connexion</h1>
      <form onSubmit={login} className="flex flex-col gap-4">
        <input type="email" name="email" autoComplete="username" required placeholder="Email" className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700" />
        <input type="password" name="password" autoComplete="current-password" required placeholder="Mot de passe" className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700" />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={pending} type="submit" className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 py-3 font-semibold text-white">
          Se connecter
        </button>
      </form>
    </div>
  );
}
