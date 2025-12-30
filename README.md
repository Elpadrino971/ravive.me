# Ravive.me - Restauration de Documents

## 🎯 Présentation

**Ravive.me** est un SaaS de restauration de documents anciens qui permet aux utilisateurs de redonner vie à leurs permis de conduire, photos de famille et documents administratifs en quelques clics.

### ✨ Points clés

- **100% Privé** : Tout le traitement se fait localement dans le navigateur. Aucune donnée n'est envoyée sur nos serveurs.
- **Paiement unique** : Pas d'abonnement, payez une seule fois et utilisez pour toujours.
- **IA de restauration** : Algorithmes avancés pour restaurer les couleurs, supprimer le bruit et améliorer la netteté.
- **PWA** : Installable sur mobile et desktop pour une expérience native.

## 🚀 Technologies

- **Next.js 16** avec App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** pour le design
- **Framer Motion** pour les animations
- **Canvas API** pour le traitement d'images côté client
- **PWA** pour l'installation mobile

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Démarrer le serveur de production
npm start
```

## 📁 Structure du projet

```
ravive.me/
├── app/
│   ├── page.tsx              # Page d'accueil (landing page)
│   ├── restore/
│   │   └── page.tsx          # Page de restauration
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Styles globaux
├── components/
│   ├── DocumentUpload.tsx    # Composant d'upload drag & drop
│   └── BeforeAfterSlider.tsx # Slider de comparaison avant/après
├── lib/
│   └── image-processor.ts    # Utilitaire de traitement d'images
└── public/
    └── manifest.json         # Manifest PWA
```

## 🎨 Fonctionnalités

### Page d'accueil
- Hero section avec value proposition claire
- Section features avec 6 avantages principaux
- Cas d'usage concrets (permis, photos, documents)
- Pricing avec 3 tiers (Gratuit, Basic, Lifetime)
- Footer complet

### Page de restauration
- Upload drag & drop avec preview
- Traitement d'image en temps réel
- 4 presets : Auto, Document, Photo, Sépia
- Slider de comparaison avant/après interactif
- Téléchargement du résultat en haute qualité

### Traitement d'images
- Ajustement automatique de luminosité et contraste
- Réduction du bruit (denoising)
- Amélioration de la netteté (sharpening)
- Correction des couleurs
- Presets optimisés par type de document

## 💰 Modèle économique

- **Essai** : 1 document gratuit (avec watermark)
- **Basic** : 9,99€ pour 10 documents
- **Lifetime** : 99€ pour documents illimités à vie

## 🔒 Confidentialité

Toutes les opérations de traitement d'images se font **localement** dans le navigateur de l'utilisateur via Canvas API. Aucune image n'est jamais envoyée sur nos serveurs.

## 📱 PWA

L'application est installable sur mobile et desktop grâce au manifest PWA, offrant une expérience proche d'une application native.

## 🚢 Déploiement

Le projet est conçu pour être déployé facilement sur **Vercel** :

```bash
vercel deploy
```

## 📄 License

Propriétaire - Tous droits réservés © 2025 Ravive.me

## 👨‍💻 Auteur

Développé avec ❤️ pour aider les gens à préserver leurs souvenirs et documents importants.
