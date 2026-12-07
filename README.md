# ZeroPou

Application de rappels pour suivre un traitement anti-poux : notifications et emails aux bons moments (premier traitement, passages du peigne fin, deuxième traitement).

## Stack

| Partie | Technologie |
|---|---|
| Frontend | React |
| Backend | Java (Spring Boot) |
| Automatisation (emails, rappels) | n8n |
| Base de données | PostgreSQL |
| Déploiement | Docker / Docker Compose |

## Architecture

```
React (frontend)  ->  API Java (backend)  ->  PostgreSQL
                            |
                            v
                    n8n (workflows)  ->  envoi des emails
```

- Le **frontend** permet de créer un traitement et de cocher les étapes faites.
- Le **backend** gère les utilisateurs, les traitements et le calendrier des rappels.
- **n8n** déclenche les workflows planifiés et envoie les emails de rappel.

## Structure du projet

```
.
├── frontend/          # App React
├── backend/           # API Java
├── n8n/               # Workflows exportés (JSON)
├── docker-compose.yml
├── .env.example
└── README.md
```

## Prérequis

- Docker et Docker Compose
- (Dev local) Node.js 20+, JDK 21+, Maven

## Installation

1. Cloner le dépôt :
   ```bash
   git clone <url-du-repo>
   cd <nom-du-repo>
   ```
2. Copier le fichier d'environnement et le remplir :
   ```bash
   cp .env.example .env
   ```
3. Lancer tout :
   ```bash
   docker compose up -d --build
   ```

## Accès

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API backend | http://localhost:8080 |
| n8n | http://localhost:5678 |

## Variables d'environnement

Exemple de `.env` :

```env
# Base de données
POSTGRES_DB=appdb
POSTGRES_USER=app
POSTGRES_PASSWORD=changeme

# Backend
SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/appdb

# n8n
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=changeme

# SMTP (envoi des emails)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
```

## Développement local (sans Docker)

```bash
# Backend
cd backend && ./mvnw spring-boot:run

# Frontend
cd frontend && npm install && npm start
```

## Workflows n8n

Les workflows sont exportés dans `n8n/`. Pour les importer : n8n, *Import from file*.

## Feuille de route

- [ ] Création de compte / traitement
- [ ] Calendrier automatique des rappels
- [ ] Emails de rappel via n8n
- [ ] Notifications push
- [ ] Déploiement en production

## Avertissement

Cette application est un outil de rappel. Elle ne remplace pas l'avis d'un médecin ou d'un pharmacien : suivre la notice du produit utilisé.
