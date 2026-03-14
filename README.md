# 🌙 Al-Ilm : Studio de Création Coranique

Al-Ilm est une application mobile puissante conçue pour permettre aux utilisateurs de générer des contenus vidéo de récitations coraniques pour TikTok, Instagram et Facebook.

## ✨ Fonctionnalités Clés
- **Studio de Synchronisation :** Calculez le texte sur l'audio par simple tapotement.
- **Générateur Magique IA :** Créez des arrière-plans uniques via DALL-E 3 pour vos vidéos.
- **Thèmes Luxury :** Design system soigné avec des animations fluides (Skia & Reanimated).
- **Monétisation Intégrée :** Système Premium et module de dons (Sadaqah Jariyah).
- **Export HD :** Génération de vidéos MP4 1080p directement sur l'appareil via FFmpeg.

## 🏗️ Architecture (Monorepo)
Le projet utilise **Turborepo** pour gérer plusieurs applications et packages :
- `apps/mobile` : Application React Native (Expo SDK 54).
- `apps/backend` : API Fastify avec Prisma ORM pour le rendu et l'IA.
- `packages/` : Configurations partagées (TypeScript, ESLint).

## 🚀 Installation

### Prérequis
- **Node.js v22** (Strictement requis pour la compatibilité Metro/Expo 54).
- **GitHub Desktop** ou Git CLI.

### Lancer le projet
1. **Installation des dépendances :**
   ```bash
   npm install --legacy-peer-deps
   ```
2. **Lancer l'application mobile :**
   ```bash
   cd apps/mobile
   PATH="/usr/local/opt/node@22/bin:$PATH" npx expo start --clear
   ```

## 🛠️ Stack Technique
- **Mobile :** Expo, React Native, Skia, Reanimated, Lucide Icons.
- **Backend :** Fastify, Prisma, PostgreSQL (ou SQLite en local), OpenAI API.
- **Génération Vidéo :** FFmpeg-kit.

---
*Maintenu par YUPI GLOBAL & Antigravity.*
