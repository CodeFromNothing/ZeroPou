import { Link } from "react-router-dom";

const avantages = [
  { titre: "Livraison rapide", texte: "Chez toi en 2 à 4 jours." },
  { titre: "Retours gratuits", texte: "30 jours pour changer d'avis." },
  { titre: "Paiement sécurisé", texte: "Carte bancaire et PayPal." },
];

export default function Accueil() {
  return (
    <div>
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Trouve ta paire{" "}
          <span className="bg-gradient-to-r from-brand-600 to-brand-700 bg-clip-text text-transparent">
            idéale
          </span>
        </h1>
        <p className="max-w-xl text-lg text-neutral-600">
          Des chaussures confortables, stylées et au meilleur prix. Découvre
          la collection Velocia.
        </p>
        <Link
          to="/produits"
          className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
        >
          Voir les produits
        </Link>
      </section>

      {/* Avantages */}
      <section className="grid gap-6 py-10 md:grid-cols-3">
        {avantages.map(({ titre, texte }) => (
          <div
            key={titre}
            className="rounded-xl border border-neutral-200 p-6 text-center"
          >
            <h3 className="mb-1 text-lg font-bold">{titre}</h3>
            <p className="text-neutral-600">{texte}</p>
          </div>
        ))}
      </section>
    </div>
  );
}