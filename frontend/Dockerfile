# =================================================================
# === Dockerfile pour le Front-end (Next.js / React) ===
# =================================================================

# -----------------------------------------------------------------
# Étape 1: "deps" - Installation des Dépendances
# Le but de cette première étape est de créer une couche Docker optimisée 
# contenant uniquement les `node_modules`. Docker met en cache les couches, 
# donc tant que `package.json` et `pnpm-lock.yaml` ne changent pas, 
# cette étape longue ne sera pas ré-exécutée, ce qui accélère les builds futurs.
# -----------------------------------------------------------------

FROM node:18-alpine AS deps

# Définir le répertoire de travail à l'intérieur du conteneur.
WORKDIR /app

# Copier uniquement les fichiers de manifeste de paquets.
# C'est la clé de l'optimisation du cache.
COPY package.json pnpm-lock.yaml ./

# Installer pnpm globalement, puis installer les dépendances du projet.
# `--frozen-lockfile` garantit que les versions exactes du fichier de verrouillage sont utilisées.
RUN npm i -g pnpm && pnpm install --frozen-lockfile


# -----------------------------------------------------------------
# Étape 2: "builder" - Construction de l'Application
# Cette étape utilise les dépendances de l'étape "deps" et le code source 
# pour construire l'application Next.js optimisée pour la production.
# -----------------------------------------------------------------

FROM node:18-alpine AS builder

WORKDIR /app

# Copier la couche `node_modules` déjà installée depuis l'étape "deps".
COPY --from=deps /app/node_modules ./node_modules

# Copier tout le reste du code source de l'application.
# (Le fichier .dockerignore à la racine exclura les fichiers inutiles comme .git, etc.)
COPY . .

# Exécuter le script de build de Next.js.
# Cela va créer un dossier `.next` avec les fichiers statiques et les bundles serveur.
RUN npm i -g pnpm && pnpm build


# -----------------------------------------------------------------
# Étape 3: "runner" - L'Image Finale de Production
# C'est l'image qui sera réellement exécutée. Elle est minimale et ne contient 
# que le strict nécessaire pour faire tourner l'application construite.
# Pas de code source, pas de dépendances de développement. C'est plus léger et plus sécurisé.
# -----------------------------------------------------------------

FROM node:18-alpine AS runner

WORKDIR /app

# Définir l'environnement de production.
# C'est une optimisation importante pour Next.js et Node.js en général.
ENV NODE_ENV=production

# Copier les artefacts de build nécessaires depuis l'étape "builder".
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Exposer le port sur lequel l'application Next.js va écouter.
EXPOSE 3000

# La commande finale pour démarrer le serveur de production Next.js.
CMD ["pnpm", "start"]