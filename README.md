# ZeroPou

Appli de rappels pour suivre un traitement anti-poux (emails et notifications aux bons moments).

## Stack
- Frontend : React
- Backend : C# / ASP.NET Core 11, Entity Framework Core et SQLite
- Automatisations (emails) : n8n
- Déploiement : Docker

## Lancer le projet
Depuis la racine du projet, avec le SDK .NET 11 et Node.js, ouvrir deux terminaux.

Dans le premier, lancer l’API.

```powershell
dotnet run --project backend
```

Dans le second, installer les dépendances puis lancer le site.

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev
```

Vite transmet les appels `/api` au serveur local. La base `backend/Database/zeropou.db` est créée au premier démarrage et exclue de Git. La création initiale utilise `EnsureCreated` et ne met pas à jour une base existante en cas de modification du modèle.

L’inscription enregistre le compte puis ouvre la connexion. Après authentification, un cookie de session HTTP-only permet de retrouver le prénom au rechargement. En production, servir le site et `/api` sur la même origine HTTPS.

## Accès
- Frontend : http://localhost:3000
- API : http://127.0.0.1:8080/api/me (401 sans connexion)
- n8n : http://localhost:5678

## Partenaire

Ce projet a été réalisé avec le soutien de [PawnHoster](https://pawnhoster.com) :

- un technicien mis à disposition pour l'aide au développement
- des VPS gratuits pour le déploiement et les tests

<p align="center">
  <a href="https://pawnhoster.com"><img src="assets/VPS3.png" alt="PawnHoster" height="200"></a>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="assets/ZeroPouLogo.png" alt="ZeroPou" height="200">
</p>
