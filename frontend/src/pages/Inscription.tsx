import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Inscription() {
  const navigate = useNavigate();
  const [erreur, setErreur] = useState("");

  const input =
    "rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        setErreur(res.status === 409 ? "Un compte existe déjà avec cet e-mail." : "Inscription impossible. Vérifiez les champs et réessayez.");
        return;
      }

      navigate("/connexion");
    } catch {
      setErreur("Le serveur ne répond pas.");
    }
  }

  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Inscription</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" name="nom" placeholder="Nom" autoComplete="family-name" required className={input} />
        <input type="text" name="prenom" placeholder="Prénom" autoComplete="given-name" required className={input} />
        <input type="email" name="email" placeholder="E-mail" autoComplete="email" required maxLength={254} className={input} />
        <input type="tel" name="telephone" placeholder="Numéro" autoComplete="tel" className={input} />
        <input type="text" name="street" placeholder="Rue" autoComplete="street-address" className={input} />
        <div className="grid grid-cols-2 gap-4">
          <input type="text" name="postalCode" placeholder="Code postal" autoComplete="postal-code" className={input} />
          <input type="text" name="city" placeholder="Ville" autoComplete="address-level2" className={input} />
        </div>
        <input type="text" name="country" placeholder="Pays" autoComplete="country-name" className={input} />
        <input type="password" name="password" placeholder="Mot de passe" autoComplete="new-password" minLength={8} required className={input} />

        {erreur && <p className="text-sm text-red-600">{erreur}</p>}

        <button type="submit" className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 py-3 font-semibold text-white">
          S'inscrire
        </button>
      </form>
    </div>
  );
}
