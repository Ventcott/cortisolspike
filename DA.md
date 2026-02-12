# DIRECTION ARTISTIQUE — CORTISOL METER

## Intention visuelle

Style :
- meme
- absurde
- ironique
- pseudo-scientifique

Référence :
Un faux outil médical qui ressemble à un site sérieux mais dégénère visuellement.

---

## Layout

Structure verticale fixe :

[ IMAGE DYNAMIQUE ]
[ JUGE ]
[ INPUT ]
[ TEXTE ]

Tout est centré horizontalement.

---

## Image dynamique

Zone image :
- largeur max : 60vw desktop
- centrée
- animée en fade / scale

### Mapping images

Faible cortisol :
- low_cortisol (1).png → référence visuelle principale
- cortisol_min_goatis.gif → version animée
- epstein_low_cortisol.png → variation meme

Fort cortisol :
- cortisol_max.png → référence visuelle principale
- cortisol_max_pigeon.png → variation absurde
- goatis_max_cortisol.png → variation meme
- epstein_max_cortisol.png → variation edgy

Ces images sont considérées comme des **templates visuels de rendu final**.

---

## Jauge

La jauge est toujours visible.

Fond :
- jauge.png
- position relative

Aiguille :
- fleche.png
- position absolute
- transform-origin: bottom center
- rotation dynamique

Animation :
- transition CSS : 0.8s ease-out

---

## Typographie

Font :
- sans-serif
- grosse taille
- lisible
- style "dashboard"

---

## Couleurs

Fond :
- noir ou gris très sombre

Texte :
- blanc

Accent :
- vert si score < 30
- jaune si 30–70
- rouge si > 70

La couleur dominante du texte doit matcher la zone de cortisol.

---

## Sons

### Faible cortisol
- Calvin Harris - Feel So Close (Lyrics).mp3
- volume : 30%
- loop : true

### Fort cortisol
- son_alarme.mp3
- volume : 60%
- loop : true

Quand un nouveau score est généré :
- stopper tous les sons
- jouer le son correspondant

---

## Animations globales

À chaque recherche :
- image fade-in
- jauge qui bouge
- texte qui slide-up

Micro-interactions :
- input avec glow léger
- aiguille qui overshoot légèrement

---

## Ton général

Le site doit donner l’impression :
- d’un outil sérieux
- mais avec des visuels débiles
- et des réactions exagérées

C’est un faux dashboard médical devenu meme.
