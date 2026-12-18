const etapes = [
  { titre: "Premier traitement", texte: "On vous guide sur le bon produit et le bon moment." },
  { titre: "Rappels automatiques", texte: "Une notification à chaque étape, sans calcul de dates." },
  { titre: "Contrôle final", texte: "On vérifie que tout est réglé, pour de bon." },
];

export default function APropos() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-10">
        <h1 className="mb-3 text-3xl font-extrabold">À propos de ZeroPou</h1>
        <p className="text-lg text-neutral-600">
          Un traitement anti-poux, fait correctement, au bon rythme, une bonne fois pour toutes.
        </p>
      </header>

      <section className="mb-10 space-y-4 text-neutral-700">
        <h2 className="text-xl font-bold text-neutral-900">Le problème</h2>
        <p>
          Les poux, ça arrive à tout le monde, et ce n'est jamais agréable. Le vrai problème, ce n'est pas le traitement lui-même, c'est de s'y tenir : une application oubliée, un deuxième passage raté, et tout est à refaire.
        </p>
      </section>

      <section className="mb-10 space-y-4 text-neutral-700">
        <h2 className="text-xl font-bold text-neutral-900">Notre approche</h2>
        <p>
          ZeroPou vous accompagne de A à Z grâce à un système de notifications intelligentes. Plus besoin de tout retenir ni de calculer les dates, on s'en charge pour vous.
        </p>
        <ul className="grid gap-4 sm:grid-cols-3">
          {etapes.map((e, i) => (
            <li key={e.titre} className="rounded-xl border border-neutral-200 p-4">
              <span className="text-sm font-semibold text-neutral-400">0{i + 1}</span>
              <h3 className="font-semibold text-neutral-900">{e.titre}</h3>
              <p className="mt-1 text-sm">{e.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="rounded-xl bg-neutral-100 p-6 text-center text-lg font-bold">
        Zéro stress, zéro oubli, zéro pou.
      </p>
    </div>
  );
}