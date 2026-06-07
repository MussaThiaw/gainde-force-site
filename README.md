# 🦁 GAÏNDÉ FORCE v2 — Site E-Commerce Fitness Premium

> Site vitrine premium avec **support photos produits réelles**, système de commande WhatsApp et design moderne.

---

## 🚀 Démarrage rapide

1. Décompresser le dossier `gainde-force-v2/`
2. Ouvrir `index.html` dans un navigateur
3. ✅ **Aucune installation requise** — 100% statique

**Déploiement gratuit :** glisser-déposer sur [netlify.com](https://netlify.com) ou [vercel.com](https://vercel.com)

---

## ⚙️ Configuration OBLIGATOIRE avant mise en ligne

### 1. Numéro WhatsApp
Dans `assets/js/whatsapp.js`, ligne 3 :
```javascript
const PHONE = '221771234567'; // ← Votre vrai numéro sénégalais
```

### 2. Liens réseaux sociaux
Dans chaque page HTML, remplacer les `href="#"` par vos vrais liens Instagram, TikTok, Facebook.

---

## 📸 AJOUTER VOS PHOTOS PRODUITS — GUIDE COMPLET

C'est la fonctionnalité principale de cette version. Chaque carte produit affiche vos vraies photos.

### Structure des dossiers images

```
assets/images/
├── products/
│   ├── halteres/          ← Photos haltères
│   │   ├── haltere-5kg-1.jpg      (vue principale)
│   │   ├── haltere-5kg-2.jpg      (vue hover/secondaire)
│   │   ├── haltere-10kg-1.jpg
│   │   ├── haltere-10kg-2.jpg
│   │   ├── haltere-12kg-1.jpg
│   │   ├── haltere-12kg-2.jpg
│   │   ├── haltere-15kg-hex-1.jpg
│   │   ├── haltere-15kg-hex-2.jpg
│   │   ├── haltere-8kg-caout-1.jpg
│   │   ├── haltere-8kg-caout-2.jpg
│   │   ├── haltere-adjustable-1.jpg
│   │   └── haltere-adjustable-2.jpg
│   │
│   ├── barres/            ← Photos barres
│   │   ├── barre-olympique-1.jpg
│   │   ├── barre-olympique-2.jpg
│   │   ├── barre-traction-1.jpg
│   │   ├── barre-traction-2.jpg
│   │   ├── barre-ez-curl-1.jpg
│   │   ├── barre-ez-curl-2.jpg
│   │   ├── barre-hex-1.jpg
│   │   ├── barre-hex-2.jpg
│   │   ├── disques-fonte-1.jpg
│   │   └── disques-fonte-2.jpg
│   │
│   ├── accessoires/       ← Photos accessoires
│   │   ├── gants-pro-1.jpg
│   │   ├── gants-pro-2.jpg
│   │   ├── tapis-sport-1.jpg
│   │   ├── corde-sauter-1.jpg
│   │   ├── bandes-resistance-1.jpg
│   │   ├── ceinture-lombaire-1.jpg
│   │   └── straps-1.jpg
│   │
│   └── packs/             ← Photos packs
│       ├── pack-debutant-1.jpg
│       ├── pack-home-gym-1.jpg
│       ├── pack-pro-1.jpg
│       └── pack-cardio-1.jpg
│
├── portfolio/             ← Photos galerie (galerie-1.jpg à galerie-9.jpg)
│   └── ...
│
├── owner/                 ← Photo fondateur
│   └── fondateur.jpg      ← ← ← IMPORTANT : photo du fondateur ici
│
├── banners/               ← Bannières catégories (optionnel)
│   ├── cat-halteres.jpg
│   ├── cat-barres.jpg
│   ├── cat-accessoires.jpg
│   └── cat-packs.jpg
│
└── testimonials/          ← Photos clients avant/après
    ├── transform-1-avant.jpg
    └── transform-1-apres.jpg
```

### Comment ça fonctionne

- **Photo présente** → affichée en plein dans la carte produit
- **Hover sur la carte** → affiche la 2ème photo (effet dual-image)
- **Photo absente** → placeholder élégant avec indication `📂 Ajouter la photo ici`

### Format recommandé des photos

| Usage | Taille | Format | Ratio |
|-------|--------|--------|-------|
| Produit principal | 800×800px min | JPG/WebP | 1:1 carré |
| Produit hover | 800×800px min | JPG/WebP | 1:1 carré |
| Fondateur | 600×800px min | JPG/WebP | 3:4 portrait |
| Galerie portfolio | Libre | JPG/WebP | Libre |

---

## 📁 Structure du projet

```
gainde-force-v2/
├── index.html          → Accueil (hero, produits vedettes, owner, témoignages)
├── boutique.html       → Catalogue 21 produits (filtres + recherche)
├── produit.html        → Fiche produit détaillée avec galerie photos
├── panier.html         → Panier complet + récapitulatif + commande WhatsApp
├── conseils.html       → 6 articles fitness + programme débutant + tips
├── portfolio.html      → Galerie masonry + transformations + lightbox
├── apropos.html        → Histoire + photo fondateur + valeurs + timeline
├── contact.html        → WhatsApp + réseaux sociaux + FAQ + livraison
│
└── assets/
    ├── css/
    │   ├── style.css       → Design system complet (Charcoal·Orange·Blanc)
    │   ├── animations.css  → Scroll-reveal, hero entrance
    │   └── responsive.css  → Mobile / tablette / desktop
    │
    ├── js/
    │   ├── products.js     → 21 produits + buildProductCard() avec images
    │   ├── cart.js         → Panier LocalStorage complet
    │   ├── whatsapp.js     → Générateur message WhatsApp automatique
    │   └── main.js         → Navbar, menu mobile, animations, filtres, toast
    │
    └── images/             → Vos photos (voir guide ci-dessus)
```

---

## 🛒 Fonctionnalités

- ✅ **Photos produits réelles** — 2 images par produit (principale + hover)
- ✅ **Placeholder élégant** si photo absente (avec indication de fichier)
- ✅ **Panier persistent** (LocalStorage — survit au rechargement)
- ✅ **Commande WhatsApp** en 1 clic avec message pré-rempli
- ✅ **Galerie masonry** avec lightbox sur portfolio
- ✅ **Photo fondateur** avec cadre premium sur À Propos
- ✅ **Recherche temps réel** et filtres catégories sur boutique
- ✅ **Animations scroll** et effets hover premium
- ✅ **100% responsive** mobile, tablette, desktop
- ✅ **Dual-image hover** sur les cartes produits

---

## 📱 Message WhatsApp généré

```
🦁 Bonjour Gaïndé Force !

Je souhaite commander :

• Haltères Fonte 10kg (la paire) × 2 = 32 000 FCFA
• Gants Musculation Pro × 1 = 6 500 FCFA

💰 Total estimé : 38 500 FCFA

Merci de confirmer disponibilité, livraison et paiement. 🙏
```

---

## 🎨 Palette de couleurs

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--bg` | `#0d0d14` | Fond principal |
| `--primary` | `#ff6b35` | Accent orange (CTAs, prix, liens) |
| `--secondary` | `#ffab00` | Accent ambre (étoiles, secondaire) |
| `--text-1` | `#ffffff` | Texte principal |
| `--text-3` | `#8888a8` | Texte secondaire/muted |

---

*© 2024 Gaïndé Force — Forged in Dakar 🦁*
