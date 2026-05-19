# Karria Creator Space

Plateforme SaaS premium pour la gestion du programme Creator Marketing de **Karria**. Inspirée par les meilleurs standards du marché (Linear, Stripe, Vercel), cette interface offre une expérience fluide et soignée pour les créateurs de contenu et les administrateurs.

## ✨ Caractéristiques

- **Identité Visuelle Premium** : Design moderne avec support complet du Dark Mode, effets de glow et micro-animations.
- **Dashboard Analytics** : Vue d'ensemble des performances, taux de réponse et croissance du réseau.
- **Gestion des Créateurs** : Filtres avancés, multi-vues (Grille/Liste) et suivi des KPIs d'engagement.
- **Administration Centralisée** : Tunnel de conversion, gestion d'équipe et logs d'activité.
- **Authentification JWT** : Sécurisée via tokens (Access & Refresh) avec injection automatique.

## 🛠️ Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Langage**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Notifications**: Sonner

## 🚀 Installation

1. **Cloner le projet**
   ```bash
   git clone git@github.com:Youorus/karria-creator.git
   cd karria-creator
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration**
   Créez un fichier `.env.local` :
   ```bash
   NEXT_PUBLIC_API_BASE_URL=your_api_url
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

## 🏗️ Architecture

Le projet est structuré par **features** pour une meilleure scalabilité :

- `src/app`: Routes et layouts (Next.js App Router).
- `src/features`: Logique métier isolée (auth, creators, dashboard, admin).
- `src/shared`: Composants UI, services API et hooks réutilisables.
- `src/providers`: Providers globaux (Auth, Theme, React Query).
- `public`: Assets statiques et icônes Karria.

## 🎨 Design System

Le système repose sur des variables CSS dynamiques définies dans `globals.css`, permettant un basculement instantané entre les thèmes clair et sombre tout en respectant l'identité visuelle de Karria (Cyan Tech / Midnight Blue).

---

© 2026 Karria Inc. Tous droits réservés.
