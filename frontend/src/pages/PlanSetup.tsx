import { useState } from "react";

const products = ["Pouxit", "Paranix", "Altopou", "Item", "Nix", "Para Spécial Poux", "Pyreflor", "Spray-Pax", "Autre"];
const options = ["Oui, et la notice convient à la personne traitée", "Pas encore", "J’ai un doute"];
const titles = ["Avez-vous déjà effectué le premier soin après avoir trouvé des poux vivants ?", "Quel produit avez-vous utilisé ?", "Quelles dates faut-il retenir ?"];

type Props = { today: string; busy: boolean; start: (data: object) => void };

export default function PlanSetup({ today, busy, start }: Props) {
  const [page, setPage] = useState(0);
  const [answer, setAnswer] = useState("");
  const [product, setProduct] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [date, setDate] = useState(today);
  const [repeat, setRepeat] = useState("");
  const earliest = new Date(today);
  earliest.setUTCDate(earliest.getUTCDate() - 12);
  const blocked = page === 0 ? answer && answer !== options[0] : page === 1 ? ingredient === "?" : repeat === "?";

  return <form className="plan-panel" onSubmit={event => {
    event.preventDefault();
    if (busy || blocked) return;
    if (page < 2) setPage(page + 1);
    else start({ product, ingredient, start: date, repeatDay: Number(repeat), confirmed: answer === options[0] });
  }}>
    <div className="flex items-center justify-between gap-6">
      <span className="plan-caption">Mon suivi · {page + 1} sur 3</span>
      <progress aria-label="Questionnaire" max={3} value={page + 1}/>
    </div>
    <h2 aria-live="polite">{titles[page]}</h2>
    <fieldset key={page} disabled={busy} className="grid gap-4">
      {page === 0 && options.map(value => <label key={value} className="plan-option">
        <input type="radio" name="answer" required checked={answer === value} onChange={() => setAnswer(value)}/>{value}
      </label>)}
      {page === 1 && <>
        <label>Nom du produit<select required value={product} onChange={e => setProduct(e.target.value)}>
          <option value="">Choisir un produit</option>{products.map(p => <option key={p}>{p}</option>)}
        </select></label>
        <label>Famille indiquée sur la notice<select required value={ingredient} onChange={e => setIngredient(e.target.value)}>
          <option value="">Vérifier la composition</option><option>Diméticone</option><option>Pyréthrinoïdes</option><option value="?">Autre ou inconnue</option>
        </select></label>
        <p>Une même marque peut proposer plusieurs formules. Vérifiez le principe actif sur l’emballage.</p>
      </>}
      {page === 2 && <>
        <label>Date du premier soin<input type="date" min={earliest.toISOString().slice(0,10)} max={today} value={date} required onChange={e => setDate(e.target.value)}/></label>
        <p>Ce calendrier couvre les douze jours qui suivent le premier soin.</p>
        <label>Quand la notice prévoit-elle un deuxième soin ?
          <select required value={repeat} onChange={e => setRepeat(e.target.value)}>
            <option value="">Choisir un délai</option>
            {[7,8,9,10].map(n => <option key={n} value={n}>{n} jours après le premier soin</option>)}
            <option value="0">Aucun deuxième soin programmé</option><option value="?">Autre délai ou doute</option>
          </select>
        </label>
      </>}
    </fieldset>
    {blocked && <aside role="status" className="mt-5 rounded-2xl bg-amber-50 p-5 text-amber-950">
      {answer === options[1] ? "Revenez après le premier soin pour démarrer votre calendrier." : "Ce calendrier ne permet pas de confirmer le soin adapté. Vérifiez la notice avec votre pharmacien avant de continuer."}
      {" "}<a className="underline" href="https://www.ameli.fr/assure/sante/themes/poux/bons-reflexes" target="_blank" rel="noreferrer">Consulter les conseils d’Ameli</a>
    </aside>}
    <div className="mt-7 flex items-center justify-between gap-3">
      {page > 0 && <button type="button" disabled={busy} onClick={() => setPage(page - 1)}>Retour</button>}
      {!blocked && <button className="plan-action ml-auto" disabled={busy}>{page < 2 ? "Continuer" : "Créer mon calendrier"}</button>}
    </div>
  </form>;
}
