import { useState } from "react";

export default function Contact() {
  const [envoye, setEnvoye] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnvoye(true);
  }

  return (
    <div className="mx-auto max-w-lg py-10">
      <h1 className="mb-6 text-3xl font-extrabold">Contact</h1>

      {envoye ? (
        <p className="rounded-lg bg-green-100 p-4 text-green-800">
          Merci, ton message a bien été envoyé !
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Ton nom"
            required
            className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700"
          />
          <input
            type="email"
            placeholder="Ton email"
            required
            className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700"
          />
          <textarea
            placeholder="Ton message"
            rows={5}
            required
            className="rounded-lg border border-neutral-300 p-3 outline-none focus:border-brand-700"
          />
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-brand-600 to-brand-700 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Envoyer
          </button>
        </form>
      )}
    </div>
  );
}