export default function Connexion() {
  return (
    <div className="mx-auto max-w-sm py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Connexion</h1>
      <form className="flex flex-col gap-4">
        <input type="email" placeholder="Email" className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700" />
        <input type="password" placeholder="Mot de passe" className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700" />
        <button type="submit" className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 py-3 font-semibold text-white">
          Se connecter
        </button>
      </form>
    </div>
  );
}