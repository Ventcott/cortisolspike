Parfait. Là on fait le **3e pilier** : le fichier que l’IA va lire pour savoir **comment coder proprement** le projet.

`techstack.md` = contrat technique.
Elle sait : framework, archi, composants, responsabilités, conventions.

---

# techstack.md

```md
# TECH STACK — CORTISOL METER (Vue.js + Tailwind)

## Objectif
Définir l’architecture technique et les bonnes pratiques pour implémenter le projet "Cortisol Meter" décrit dans brief.md et DA.md.

Le projet doit être :
- simple
- modulaire
- lisible
- facilement extensible
- optimisé pour génération par IA

---

## Stack principale

### Frontend Framework
- Vue.js 3
- Composition API
- `<script setup>`

### Build Tool
- Vite

### Styling
- TailwindCSS
- Mobile-first
- Utility-first

### Assets
- Images et sons locaux (dossier `reference_DA/`)

---

## Structure du projet

```

/src
/assets
/reference_DA
/components
CortisolGauge.vue
CortisolImage.vue
SearchBar.vue
ExplanationText.vue

/data
cortisolMap.js

/composables
useCortisol.js
useAudio.js

App.vue
main.js

````

---

## Responsabilités des composants

### App.vue
Root component.
- orchestre l’état global
- contient la logique principale
- passe les props aux composants enfants

---

### CortisolGauge.vue
Responsabilité :
- afficher `jauge.png`
- afficher `fleche.png`
- animer la rotation selon `score`

Props :
```js
score: Number (0–100)
````

---

### CortisolImage.vue

Responsabilité :

* afficher l’image dynamique selon score

Props :

```js
score: Number
```

Mapping interne :

* score < 30 → images low cortisol
* score > 70 → images high cortisol
* sinon → rien

---

### SearchBar.vue

Responsabilité :

* champ input
* emit événement `onSearch(aliment)`

---

### ExplanationText.vue

Responsabilité :

* afficher le texte humoristique
* style dépend du score

Props :

```js
score: Number
aliment: String
```

---

## Data Layer

### cortisolMap.js

Contient une table fictive :

```js
export const cortisolMap = {
  pizza: 85,
  brocoli: 10,
  café: 75,
  eau: 0,
  redbull: 100
}
```

Fallback :

* si aliment inconnu → score aléatoire

---

## Composables

### useCortisol.js

Responsabilité :

* générer score
* gérer zones (low / mid / high)

Expose :

```js
score
generateScore(aliment)
zone (low | mid | high)
```

---

### useAudio.js

Responsabilité :

* jouer / stopper les sons

Mapping :

* low → Calvin Harris
* high → son_alarme
* mid → silence

Fonctions :

```js
playLow()
playHigh()
stopAll()
```

---

## Gestion des assets

Tous les assets doivent être importés :

```js
import low1 from "@/assets/reference_DA/low_cortisol (1).png"
```

Jamais de lien externe.

---

## Règles de design Vue

* 1 composant = 1 responsabilité
* aucune logique métier dans les composants UI
* toute logique dans composables
* props → descendantes
* events → remontants

---

## Animations

Utiliser :

* CSS transitions
* Tailwind classes
* `transition-transform`
* `transition-opacity`

Pas de lib externe.

---

## Tailwind conventions

* pas de CSS custom sauf exceptions
* classes utilitaires uniquement
* dark background par défaut

Exemples :

```html
<div class="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
```

---

## Audio

Utiliser API native :

```js
const audio = new Audio(src)
audio.loop = true
audio.play()
```

Toujours :

* stopper avant de rejouer
* un seul son actif à la fois

---

## Performance / Simplicité

* Pas de backend
* Pas d’API
* Pas de stockage
* 100% client-side
* JSON local uniquement

---

## Philosophie d’implémentation

Ce projet est :

* un mini-jeu
* un fake dashboard
* un générateur de réactions visuelles

Donc :

* priorité à l’UX
* animations fluides
* feedback immédiat
* aucune validation complexe

```
