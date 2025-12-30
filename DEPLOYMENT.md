# 🚀 Guide de Déploiement - Ravive.me

## ✅ Ce qui est fait

### Fonctionnalités principales
- ✅ Landing page complète avec hero, features, pricing
- ✅ Page de restauration avec upload drag & drop
- ✅ Moteur de traitement d'images (Canvas API)
- ✅ 4 presets de restauration (Auto, Document, Photo, Sépia)
- ✅ Slider de comparaison avant/après
- ✅ Téléchargement des documents restaurés

### Système de licences
- ✅ Version gratuite (1 doc avec watermark)
- ✅ Plan Basic (10 docs sans watermark)
- ✅ Plan Lifetime (illimité)
- ✅ Gestion des licences en localStorage
- ✅ Compteur de documents restants
- ✅ Modal d'upgrade quand limite atteinte
- ✅ Watermark double (bas + diagonal) sur version gratuite

### Pages légales
- ✅ Politique de confidentialité (RGPD)
- ✅ Conditions générales d'utilisation
- ✅ Mentions légales
- ✅ Toutes liées dans le footer

### Paiement
- ✅ Page checkout avec 2 plans
- ✅ Interface prête pour Stripe
- ✅ FAQ paiement
- ✅ Liens depuis la landing page

### SEO & PWA
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Meta tags optimisés
- ✅ Manifest PWA
- ✅ Générateur d'icônes PWA (HTML)

---

## 📝 À faire avant le lancement

### 1. Icônes PWA (5 minutes)
```bash
# Ouvrir dans le navigateur :
open http://localhost:3000/generate-icons.html

# Cliquer sur :
- "Download 192x192 Icon" → sauvegarder dans public/
- "Download 512x512 Icon" → sauvegarder dans public/
```

### 2. Stripe Payment (30 minutes)

#### a. Créer un compte Stripe
1. Aller sur https://stripe.com
2. Créer un compte
3. Activer le mode Production

#### b. Créer les produits
Dans le Dashboard Stripe :
- **Produit 1 :** Ravive.me Basic - 9.99€ (paiement unique)
- **Produit 2 :** Ravive.me Lifetime - 99€ (paiement unique)

#### c. Variables d'environnement
Créer `.env.local` :
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### d. Implémenter le paiement
Fichier à modifier : `app/checkout/page.tsx`
```typescript
// Remplacer la ligne 15 par :
const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

// Dans handleCheckout, remplacer par :
const response = await fetch('/api/checkout', {
  method: 'POST',
  body: JSON.stringify({ plan }),
});
const { sessionId } = await response.json();
await stripe.redirectToCheckout({ sessionId });
```

Créer `app/api/checkout/route.ts` :
```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const { plan } = await req.json();

  const prices = {
    basic: 'price_xxx', // ID du prix Stripe
    lifetime: 'price_yyy',
  };

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price: prices[plan],
      quantity: 1,
    }],
    mode: 'payment',
    success_url: `${req.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.headers.get('origin')}/checkout`,
  });

  return Response.json({ sessionId: session.id });
}
```

### 3. Informations légales (15 minutes)

Mettre à jour dans `app/legal/page.tsx` :
```typescript
// Ligne 20-25, remplacer par vos vraies infos :
<strong>Raison sociale :</strong> Votre Nom/Société<br />
<strong>SIRET :</strong> XXX XXX XXX XXXXX<br />
<strong>Adresse :</strong> Votre adresse complète<br />
```

### 4. Domaine et Déploiement (10 minutes)

#### a. Acheter le domaine
- Aller sur votre registrar préféré
- Acheter `ravive.me` (~8€/an)

#### b. Déployer sur Vercel
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Lier au domaine
vercel domains add ravive.me
```

#### c. Configurer le DNS
Dans votre registrar, ajouter les DNS records :
```
A     @     76.76.21.21
CNAME www   cname.vercel-dns.com
```

### 5. Email professionnel (optionnel, 20 minutes)

Créer des aliases avec votre hébergeur email :
- `contact@ravive.me`
- `support@ravive.me`
- `payment@ravive.me`
- `privacy@ravive.me`
- `legal@ravive.me`

Ou utiliser Cloudflare Email Routing (gratuit).

---

## 🎯 Checklist de lancement

- [ ] Icônes PWA générées et ajoutées
- [ ] Compte Stripe créé et configuré
- [ ] Produits Basic et Lifetime créés dans Stripe
- [ ] API Stripe intégrée et testée
- [ ] Informations légales complétées
- [ ] Domaine acheté
- [ ] Site déployé sur Vercel
- [ ] DNS configuré
- [ ] Emails professionnels configurés
- [ ] Test de bout en bout :
  - [ ] Upload d'image fonctionne
  - [ ] Restauration fonctionne
  - [ ] Watermark apparaît sur version gratuite
  - [ ] Limite gratuite fonctionne
  - [ ] Modal d'upgrade s'affiche
  - [ ] Page checkout s'affiche
  - [ ] Paiement Stripe fonctionne
  - [ ] Licence s'active après paiement
  - [ ] Téléchargement fonctionne
- [ ] Test sur mobile
- [ ] Test sur différents navigateurs (Chrome, Firefox, Safari)

---

## 🔧 Commandes utiles

```bash
# Développement local
npm run dev

# Build de production
npm run build

# Tester le build
npm run start

# Déployer
vercel --prod
```

---

## 📊 Après le lancement

### Analytics (recommandé)
Ajouter Google Analytics ou Plausible :
```html
<!-- Dans app/layout.tsx -->
<Script src="https://plausible.io/js/script.js" data-domain="ravive.me" />
```

### Monitoring
- Vercel Analytics (intégré)
- Sentry pour les erreurs
- Stripe Dashboard pour les paiements

### Marketing
- Créer une page Twitter/X
- Post sur Product Hunt
- Post sur Reddit (r/SideProject)
- Créer des démos vidéo

---

## 💡 Améliorations futures

### Court terme (2-4 semaines)
- [ ] Améliorer les algorithmes de restauration avec TensorFlow.js
- [ ] Ajouter plus de presets (Noir & blanc, Contraste élevé, etc.)
- [ ] Mode batch pour restaurer plusieurs docs en une fois
- [ ] Support PDF (pas juste images)

### Moyen terme (1-3 mois)
- [ ] Application mobile React Native
- [ ] API pour les développeurs
- [ ] Système d'affiliation
- [ ] Blog avec tutoriels

### Long terme (6+ mois)
- [ ] OCR pour extraire le texte des documents
- [ ] Traduction automatique de documents
- [ ] Collaboration (partage de documents)
- [ ] Version entreprise avec dashboard admin

---

## 📞 Support

Si vous avez des questions :
- GitHub Issues : https://github.com/votre-username/ravive.me
- Email : support@ravive.me

---

**Bon lancement ! 🚀**
