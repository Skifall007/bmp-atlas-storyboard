# BMP Atlas — Storyboard Edition

Une présentation cinématographique interactive en **7 actes** pour explorer les **48 patterns de business models** contemporains.

## Format Technique

- **Résolution**: DCI 4K (21:9) — avec adaptation responsive
- **Frame Rate**: 24 FPS
- **Technology Stack**: React + Babel + Tailwind CSS
- **Langues**: Français
- **Responsive**: ✅ Desktop, Tablette, Mobile (optimisé pour tous les appareils)

## Adaptations Mobiles

Le site est entièrement optimisé pour les appareils mobiles :

| Breakpoint | Appareils | Adaptations |
|-----------|-----------|------------|
| **1440px+** | Desktop | Expérience complète avec lettebox et métadonnées |
| **768px** | Tablettes (iPad) | Colonnes réduites, padding adaptés, polices fluid |
| **480px** | Mobiles (iPhone) | Mise en page mono-colonne, navigation tactile, UI compacte |
| **360px** | Ultra-compacts | Support complet |

**Optimisations spécifiques au mobile:**
- Polices avec `clamp()` pour adaptation fluide
- Navigation par flèches masquée (gestes tactiles optimisés)
- Padding et marges réduits pour petit écran
- Timeline optimisée pour les pouces
- Grilles single-column sur mobile
- Métadonnées simplifiées pour économiser l'espace

## Contenu

Explorez 7 regroupements économiques :

1. **Revenus & tarification d'usage** — Comment l'argent entre-t-il dans l'organisation ?
2. **Positionnement & accessibilité** — Comment le prix positionne-t-il l'offre ?
3. **Canaux & distribution** — Comment la valeur arrive-t-elle au client ?
4. **Relation client & valeur perçue** — Comment la relation se stabilise-t-elle ?
5. **Contribution & ouverture** — Comment la communauté contribue-t-elle ?
6. **Actifs, ressources & données** — Comment les ressources sont-elles valorisées ?
7. **Plateformes & écosystèmes** — Comment les acteurs collaborent-ils ?

## Installation locale

```bash
python3 -m http.server 8000
```

Puis ouvrez **http://localhost:8000** dans votre navigateur.

Testez le responsive en ouvrant les DevTools (F12) et en utilisant le mode responsive (Cmd+Shift+M sur Mac).

## Déploiement

Pour partager le site en ligne :

### Avec ngrok (tunnel temporaire)
```bash
brew install ngrok
ngrok http 8000
```

### Avec Netlify (déploiement permanent)
Glissez-déposez le dossier sur [https://app.netlify.com](https://app.netlify.com)

### Avec Vercel
```bash
npm install -g vercel
vercel
```

## Fichiers

- `index.html` — Point d'entrée principal (avec styles responsive)
- `variante-c/story.jsx` — Logique React du Storyboard
- `data.jsx` — Données des 48 patterns (7 groupes)
- `uploads/` — Assets et ressources

## License

Propriété intellectuelle — Tous droits réservés

---

**Atlas filmé des 48 modèles d'affaires contemporains** 🎬
**Optimisé pour tous les appareils** 📱💻
