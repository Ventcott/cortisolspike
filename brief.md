# PROJET — CORTISOL METER (FICTIF / FUN)

## Objectif
Créer un site web one-page interactif et absurde permettant à l’utilisateur de :
- entrer un aliment
- afficher un score fictif de cortisol (0–100)
- visualiser ce score via une jauge animée
- afficher une image dynamique selon le niveau
- jouer un son selon le niveau
- afficher un texte explicatif humoristique

Le projet est volontairement non scientifique, gamifié, parodique.

---

## Structure globale de la page

Ordre vertical strict :

1. Image dynamique (selon cortisol)
2. Jauge animée
3. Barre de recherche
4. Texte explicatif

Aucune autre section. Aucune navigation.

---

## Assets disponibles (chemins relatifs)

### Jauge
- `reference_DA/jauge.png` → fond statique de jauge
- `reference_DA/fleche.png` → aiguille rotative

### Images faible cortisol (zone verte)
- `reference_DA/low_cortisol (1).png`
- `reference_DA/cortisol_min_goatis.gif`
- `reference_DA/epstein_low_cortisol.png`

### Images fort cortisol (zone rouge)
- `reference_DA/cortisol_max.png`
- `reference_DA/cortisol_max_pigeon.png`
- `reference_DA/goatis_max_cortisol.png`
- `reference_DA/epstein_max_cortisol.png`

### Sons
- `reference_DA/son_alarme.mp3` → joué si score > 70
- `reference_DA/Calvin Harris - Feel So Close (Lyrics).mp3` → joué si score < 30

---

## Logique de score

Score cortisol = nombre aléatoire ou déterminé par table interne entre 0 et 100.

Zones :

- 0–30 → faible cortisol
- 30–70 → moyen
- 70–100 → fort cortisol

---

## Règles dynamiques

### Si score 0–30 :
- afficher UNE image aléatoire parmi :
  - low_cortisol (1).png
  - cortisol_min_goatis.gif
  - epstein_low_cortisol.png
- jouer Calvin Harris en loop

### Si score 30–70 :
- pas de son
- pas d’image spéciale (ou image neutre optionnelle)

### Si score 70–100 :
- afficher UNE image aléatoire parmi :
  - cortisol_max.png
  - cortisol_max_pigeon.png
  - goatis_max_cortisol.png
  - epstein_max_cortisol.png
- jouer son_alarme.mp3 en loop

---

## Jauge

La jauge est composée de :
- fond : jauge.png
- aiguille : fleche.png

L’aiguille doit :
- être centrée
- pivoter de -90° à +90°
- angle = (score / 100) * 180° - 90°

---

## Interaction principale

Input :
- champ texte central
- placeholder : "Entre un aliment"

Au submit :
- générer score
- animer jauge
- afficher image
- jouer son
- afficher texte

---

## Texte explicatif

Le texte doit être :
- humoristique
- absurde
- exagéré
- dépendant du score

Exemples :

Faible :
"Ton cortisol est tellement bas que ton corps pense que t’es en vacances."

Moyen :
"T’es dans un entre-deux chelou, ni stressé, ni chill."

Fort :
"Ton système nerveux vient de partir en burn-out."
