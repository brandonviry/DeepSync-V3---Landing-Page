# DeepSync V3 - Landing Page

Landing page professionnelle pour DeepSync V3, le premier agent IA polymorphe qui adapte son interface en temps réel.

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Builder pour la production
npm run build

# Prévisualiser le build de production
npm run preview
```

Le serveur de développement démarre sur `http://localhost:4321`



### Palette de Couleurs

| Couleur | Hex | Usage |
|---------|-----|-------|
| Electric Indigo | `#4B00FF` | Couleur principale (IA au repos) |
| Living Coral | `#FF6B4C` | Accent (IA en réflexion) |
| Neon Purple | `#9333EA` | Accents secondaires |
| Tech Cyan | `#22D3EE` | Highlights |
| Primary Black | `#050505` | Fond principal |

### Typographie

- **Titres** : Space Mono (Google Fonts)
- **Corps** : Inter (Google Fonts)
- **Code** : JetBrains Mono (Google Fonts)

## 🏗️ Architecture

### Stack Technique

- **Framework** : Astro 5.0+
- **Styling** : Tailwind CSS 4.1+
- **Interactivité** : Svelte 5.0+
- **TypeScript** : Strict mode

### Structure Atomic Design

```
src/
├── components/
│   ├── ui/              # Atomes (Button, Heading, Text, etc.)
│   ├── layout/          # Organismes (Header, Footer, BaseLayout)
│   ├── svelte/          # Composants Svelte interactifs
│   ├── FeatureCard.astro       # Molécules
│   ├── TestimonialCard.astro
│   ├── LogoGrid.astro
│   ├── FAQItem.astro
│   └── WaitlistForm.astro
├── pages/
│   └── index.astro      # Page principale
└── styles/
    └── global.css       # Styles globaux + variables CSS
```

## 📦 Composants

### Composants UI (Atomes)

- **Button** : Boutons avec variantes (primary, secondary, ghost)
- **Heading** : Titres H1-H6 avec support gradient
- **Text** : Paragraphes et textes personnalisables
- **Input** : Champs de formulaire stylisés
- **Card** : Cartes avec effet glassmorphism
- **Container** : Conteneurs responsive
- **Image** : Images optimisées

### Composants Svelte (Interactifs)

- **PolymorphicDemo** : Démo interactive du morphing d'interface (Chat → Spreadsheet → Globe)
- **BreathingBackground** : Fond animé qui suit la souris
- **TypewriterText** : Effet machine à écrire pour les textes
- **StatsCounter** : Compteurs animés avec IntersectionObserver

### Composants Réutilisables (Molécules)

- **FeatureCard** : Cartes de fonctionnalités
- **TestimonialCard** : Témoignages clients avec photo
- **LogoGrid** : Grille de logos partenaires
- **FAQItem** : Questions/réponses avec accordéon
- **WaitlistForm** : Formulaire d'inscription waitlist

### Layouts (Organismes)

- **BaseLayout** : Layout de base avec SEO optimisé
- **Header** : Navigation responsive avec menu mobile
- **Footer** : Pied de page avec liens
- **Section** : Wrapper de section avec padding configurable

## 🎯 Sections de la Page

1. **Hero** : Titre accrocheur + typewriter effect + CTA
2. **Social Proof** : Logos de partenaires
3. **Demo Interactive** : Démonstration du morphing d'interface (Svelte)
4. **Stats** : Compteurs animés (0ms latency, 99.9% accuracy, etc.)
5. **Features** : Grille de 6 fonctionnalités principales
6. **Benefits** : Liste des bénéfices avec icônes
7. **Testimonials** : 3 témoignages clients
8. **FAQ** : Questions fréquentes avec accordéon
9. **Final CTA** : Formulaire waitlist

## 🎨 Effets Visuels

### Animations Svelte

- **Morphing d'interface** : Transition fluide entre Chat, Spreadsheet et Globe 3D
- **Typewriter** : Texte qui s'écrit lettre par lettre
- **Counters** : Compteurs animés avec easing
- **Breathing Background** : Orbes lumineux qui pulsent et suivent la souris

### Effets CSS

- **Glassmorphism** : Cartes vitrées avec backdrop-blur
- **Gradients** : Gradients néon (indigo, coral, cyan)
- **Glow effects** : Ombres lumineuses sur hover
- **Grid pattern** : Grille géométrique subtile en background

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints adaptés :

- **Mobile** : < 640px
- **Tablet Portrait** : 641px - 768px
- **Tablet Landscape** : 769px - 1024px
- **Desktop** : > 1025px

## ♿ Accessibilité

- Contraste de couleurs WCAG AA compliant
- Focus states visibles pour la navigation au clavier
- Attributs ARIA appropriés
- Alt texts pour toutes les images
- Semantic HTML

## 🔍 SEO

### Optimisations

- Meta tags Open Graph et Twitter Cards
- Canonical URLs
- Structured data (à ajouter si besoin)
- Sitemap XML (généré automatiquement par Astro)
- Robots.txt
- Performance optimisée (Lighthouse score 90+)

### Meta Tags Inclus

- Title et Description optimisés
- Keywords pertinents
- OG Image (à créer : `/public/og-image.png`)
- Theme color
- Favicon

## 🚀 Déploiement

### Build de Production

```bash
npm run build
```

Le build génère un dossier `dist/` prêt pour le déploiement.

### Plateformes Recommandées

- **Vercel** : Déploiement automatique depuis Git
- **Netlify** : Configuration zero-effort
- **GitHub Pages** : Gratuit pour projets open-source
- **Cloudflare Pages** : Excellent pour performance globale

### Variables d'Environnement

Aucune variable d'environnement requise pour le moment.

## 📝 TODO

- [ ] Générer le logo avec IA (voir `../logo-prompts.md`)
- [ ] Créer l'OG image (`/public/og-image.png`)
- [ ] Ajouter les logos des partenaires dans `/public/logos/`
- [ ] Configurer le backend pour le formulaire waitlist
- [ ] Ajouter Google Analytics (optionnel)
- [ ] Tester sur vrais devices mobile
- [ ] Optimiser les images (WebP, AVIF)
- [ ] Ajouter un favicon personnalisé

## 🧞 Commands Astro

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 📄 Licence

Projet propriétaire - SYNCRO LABS © 2025

## 🤝 Contribution

Ce projet est actuellement fermé aux contributions externes.

## 📞 Contact

Pour toute question sur le projet : contact@syncrolabs.ai

---

**Built with** ⚡ by [SYNCRO LABS](https://syncrolabs.ai)
