# orders-api

Api de gestion des commandes

## Démarrage local

```bash
npm start
```

Le service écoute sur le port 3000.

## Routes

- `/` : informations du service
- `/health` : état de santé

## Construire l'image Docker

```bash
docker build -t orders-api:local .
```

## Lancer le conteneur

```bash
docker run --rm -p 3000:3000 orders-api:local
```

## Vérifier le service

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
```

## CI/CD

Le workflow GitHub Actions construit et publie l'image dans GitHub Container Registry à chaque push sur la branche main.
