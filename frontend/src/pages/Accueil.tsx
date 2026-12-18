import { Link } from "react-router-dom";
import "./Accueil.css";

const icons = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></>,
  bell: <path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 9h18c0-3-3-3-3-9M10 21q2 2 4 0M12 2v1"/>,
  heart: <path d="M12 21 4 13C-3 6 6-2 12 5c6-7 15 1 8 8Z"/>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  down: <path d="M12 4v16m-6-6 6 6 6-6"/>,
  check: <path d="m5 12 5 5L20 7"/>,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

const steps = [
  ["calendar", "Un calendrier personnalisé", "La date du premier soin sert de point de départ. ZeroPou vous aide à repérer les jours de contrôle et la prochaine application prévue par votre notice."],
  ["bell", "Des rappels au bon moment", "Un e-mail ou une notification vous rappelle le geste du jour. Vous savez quand sortir le peigne fin ou prévoir du temps pour un nouveau soin."],
  ["heart", "Un suivi jusqu’au bout", "Après la dernière application, le calendrier garde les prochains contrôles en vue. Vous pouvez partager les dates avec la personne qui prend le relais."],
] as const;

const dates = [
  ["J0", "Le premier soin", "Si vous commencez un mercredi soir, ce mercredi devient le jour zéro. Notez le produit utilisé et la date de l’application. C’est aussi l’occasion de prévoir le temps nécessaire pour s’occuper des peignes, des serviettes et des taies d’oreiller."],
  ["J2", "Le premier contrôle", "Dans cet exemple, le premier contrôle tombe le vendredi. Le rappel vous invite à examiner les cheveux au peigne fin. Si vous retrouvez des poux vivants, demandez conseil à votre pharmacien avant de modifier le traitement."],
  ["J7", "La prochaine application", "Le mercredi suivant marque une semaine depuis le début du suivi. Dans notre exemple, la notice prévoit une deuxième application ce jour-là. Pour votre famille, retenez la date et le temps de pose indiqués sur votre produit."],
  ["J12", "Le bilan", "Le lundi suivant, un dernier rappel vous invite à refaire le point. Si vous avez un doute sur ce que vous voyez au peigne, les dates et le nom du produit vous aideront à expliquer la situation à un professionnel de santé."],
];

const questions = [
  ["Comment compter les jours du calendrier ?", "Le premier soin correspond à J0. Le lendemain est J1 et le surlendemain J2. Si vous commencez un samedi, J2 tombe donc le lundi et J7 le samedi suivant. Ces repères restent les mêmes quel que soit le jour de la semaine où vous commencez."],
  ["Pourquoi les dates peuvent-elles varier ?", "Le calendrier du projet s’appuie sur deux exemples de traitement, l’un à base de diméticone et l’autre à base de pyréthrinoïdes. Même si certaines dates se ressemblent, les consignes peuvent varier d’un produit à l’autre. Vérifiez sur la notice si une nouvelle application est prévue et à quel moment."],
  ["Comment s’organiser quand plusieurs adultes se relaient ?", "Gardez ensemble le nom du produit, la date du premier soin et la prochaine étape. Par exemple, si votre enfant passe le week-end chez un proche, indiquez-lui quel contrôle est prévu et ce qui a déjà été fait. Une date précise évite d’avoir à interpréter « dans quelques jours »."],
  ["Que faire si j’ai manqué un rappel ?", "Repartez de la date à laquelle le soin a réellement eu lieu. Si l’oubli concerne une application, consultez la notice ou demandez à votre pharmacien comment reprendre le suivi. ZeroPou sert à organiser les dates et ne décide pas d’une dose ou d’un changement de produit."],
];

export default function Accueil() {
  return (
    <div className="home">
      <section className="intro">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow"><Icon name="bell"/> Suivi anti-poux</p>
            <h1>Le traitement<br/>anti-poux, en<br/><em>toute sérénité.
              <svg aria-hidden="true" viewBox="0 0 400 20" preserveAspectRatio="none"><path d="M3 16Q155 -6 396 12Q158 6 3 19Z" fill="#70c6ba"/></svg>
            </em></h1>
            <p className="lead">ZeroPou vous accompagne du premier soin au dernier contrôle, avec un calendrier personnalisé et des rappels pour ne rien oublier.</p>
            <div className="actions">
              <Link className="primary" to="/inscription">Créer mon compte <Icon name="arrow"/></Link>
              <a href="#fonctionnement">Comment ça marche ? </a>
            </div>
          </div>
          <div className="portrait">
            <img src="/famille-zeropou.webp" alt="Une mère passe un peigne fin dans les cheveux de sa fille souriante." fetchPriority="high"/>
            <div className="reminder">
              <span className="symbol"><Icon name="bell"/></span>
              <div><small>Rappel du jour</small><strong>Contrôle au peigne fin</strong></div>
              <span className="done"><Icon name="check"/></span>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap how" id="fonctionnement">
        <p className="label">Comment ça marche ?</p>
        <h2>Votre suivi en trois étapes</h2>
        <div className="steps">{steps.map(([icon,title,body]) => <article key={icon}>
          <span className="symbol"><Icon name={icon}/></span><h3>{title}</h3><p>{body}</p>
        </article>)}</div>
      </section>
      <section className="schedule">
        <div className="wrap columns">
          <div>
            <p className="label">Le calendrier ZeroPou</p>
            <h2>Du premier mercredi au dernier contrôle</h2>
            <p>Après une journée d’école, vous découvrez des poux et faites le premier soin le soir même. Quelques jours plus tard, une question revient. Était-ce mardi ou mercredi ? La réponse compte pour savoir quand prévoir la suite.</p>
            <p>ZeroPou part de ce premier soir pour donner une date à chaque étape. Voici un exemple sur douze jours. Les dates sont indicatives et la notice de votre produit reste la référence.</p>
          </div>
          <ol>{dates.map(([day,title,body]) => <li key={day}><span>{day}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        </div>
      </section>
      <section className="wrap faq">
        <p className="label">Questions fréquentes</p><h2>Le suivi au quotidien</h2>
        {questions.map(([title,body]) => <details key={title}><summary>{title}</summary><p>{body}</p></details>)}
        <p>Une question sur ZeroPou ? <Link to="/contact">Contactez-nous</Link></p>
      </section>
    </div>
  );
}
