# ker

Site de **Ker**, crêperie française à Monterrey (projet fictif). Site statique en [Astro](https://astro.build), en espagnol, d'après la maquette Figma.

Pages :

| Route | Contenu |
| --- | --- |
| `/` | Accueil : hero plein écran, favoris, la casa, menú del día, para llevar, accès |
| `/carta` | Carte complète (38 plats et boissons), navigation par catégories |
| `/historia` | Histoire de Marceau & Ana, valeurs |
| `/visitanos` | Réservation (envoie un message WhatsApp pré-rempli), horaires, concerts, FAQ |

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

Déploiement : importer le repo sur Vercel ou Netlify (preset Astro, aucune config nécessaire).

## Où modifier quoi

- **Carte, prix, favoris, coordonnées** : `src/data/menu.ts`
- **Couleurs et typos** : `src/styles/global.css` (bordeaux `#4A0B13`, crème `#F2E8D5`, Syne / DM Sans / Yellowtail)
- **Logo, sceau, séparateur** : `src/components/Logo.astro`, `Seal.astro`, `Ornament.astro` (en code, pas en image)
- **Numéro WhatsApp** : `info.whatsapp` dans `src/data/menu.ts` (actuellement factice)

## Photos à remplacer

Les fichiers dans `public/images/` sont **provisoires** (fonds unis). Les vraies photos sont dans le fichier Figma : il suffit de les exporter avec ces noms exacts.

- `public/images/hero-galette.jpg` — photo du hero (galette sur la plancha), ~2000 px de large
- `public/images/interior.jpg` — la salle
- `public/images/marca/` — `packaging.jpg`, `cups.jpg`, `napkins.jpg`, `plates.jpg`, `apron.jpg`
- `public/images/platos/` — une photo carrée par plat (800 × 800) :
  `oeuf-fromage`, `complete`, `vegetarienne`, `galette-saucisse`, `forestiere`, `chevre-miel`, `saumon`,
  `poblana`, `regia`, `fundidora`, `arrachera`,
  `le-matin`, `le-parisien`, `le-regio`,
  `beurre-sucre`, `citron-sucre`, `chocolat`, `caramel`, `cajeta-nuez`, `nutella-banane`, `fresas`, `glorias`, `normande`, `suzette`,
  `espresso`, `cafe-de-olla`, `cafe-au-lait`, `te`, `chocolate-caliente`, `agua-fresca`, `limonada`, `jugo-naranja`, `bolee-cidre`, `cerveza`, `kir-normand`,
  `menu-del-dia`, `antes-concierto`, `petit-mousse` (tous en `.jpg`)

## À faire

- Version française (le sélecteur ES / FR est affiché mais pas encore relié)
- Vraie adresse, numéro WhatsApp et carte Google Maps

---

Site designé et réalisé par [Oswald Solutions](https://oswaldsolutions.fr).
