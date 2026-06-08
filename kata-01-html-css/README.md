# Kata 1 — HTML/CSS avec Tailwind

**Séance 1 — partie 1 | Durée estimée : 20-30 min**

---

## Introduction : le CSS utility-first

Traditionnellement, on séparait le HTML et le CSS : on nommait des classes par "composant" dans le HTML (`.developer-card`, `.badge`), puis on les définissait dans un fichier `.css` séparé. 
Cette approche était dite sémantique et permettait de gérer les gros projets.
De nos jours, il s'agit plus d'utiliser des classes CSS qui définissent le style (car le CSS reste verbeux) comme `.border-red` pour une bordure rouge et l'idée est de l'utiliser dans le HTML, pour plus de lisibilité.
On se passe donc de créer une "sémantique" qui va être difficile à maintenir dans le temps, surtout s'il ne coïncide pas avec un design system existant.

Plus d'informations avec cet excellent [billet de blog](https://frontstuff.io/in-defense-of-utility-first-css) qui date de 2018 à l'heure où l'adoption des utility-first class n'était pas encore répandu.


**Tailwind est né pour utiliser les utility first class dans un framework.**

Au lieu de :

```css
/* styles.css */
.developer-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 24px;
}
```

On écrit :

```html
<article class="bg-white rounded-xl shadow-md p-6">
```

**Ce que ça change :**
- Le HTML *est* la source de vérité du style — pas besoin de jongler entre deux fichiers
- Tailwind ne génère que le CSS utilisé — zéro déchet en production
- Les classes sont prévisibles et documentées : `p-6` = `padding: 1.5rem`, toujours, partout

**Comment utiliser la documentation Tailwind :**
Cherchez le nom de la propriété CSS que vous voulez sur [tailwindcss.com/docs](https://tailwindcss.com/docs) (ex: "flex", "gap", "rounded") et vous trouverez les classes disponibles avec leurs valeurs.

---

## Objectif du kata

Styliser trois fiches de développeur·es avec Tailwind en utilisant les flexbox.
Le HTML sémantique est fourni complet — vous ne touchez qu'aux classes Tailwind.

---

## Démarrage

Ouvrez `index.html` directement dans votre navigateur — aucun serveur nécessaire.
Les classes manquantes sont marquées avec des commentaires `<!-- TODO: ... -->`.

---

## Exercices

### Exercice 1 — Centrer la page
Donnez au `<body>` un fond gris clair (`bg-gray-100`) et du padding vertical.
Limitez la largeur du conteneur principal et centrez-le horizontalement.

> Indice `<body>` : `bg-gray-100 py-12`
> 
> Indice conteneur : `max-w-2xl mx-auto px-4`

### Exercice 2 — Styliser la carte
Chaque `<article>` doit avoir un fond blanc, des coins arrondis, une ombre portée et du padding intérieur.

> Indice : `bg-white rounded-xl shadow-md p-6`

### Exercice 3 — Avatar et infos côte à côte (flexbox)
Utilisez flexbox pour placer l'avatar à gauche et les informations à droite, avec un espace entre les deux.
L'avatar doit être rond et ne pas se rétrécir.

> Indice : `flex items-start gap-4` sur le conteneur, `w-16 h-16 rounded-full object-cover flex-shrink-0` sur l'image

### Exercice 4 — Badges plat et restaurant
Stylisez les deux badges avec une couleur de fond douce, du texte coloré, et des coins entièrement arrondis (pill shape).

> Indice badge plat : `bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded-full`
>
> Indice badge restaurant : `bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full`
> 

### Exercice 5 (Bonus) — Grille 3 colonnes
Remplacez la disposition en colonne par une grille : 3 colonnes sur écran large, 1 colonne sur mobile.

> Indice : remplacez `flex flex-col gap-6` par `grid grid-cols-1 md:grid-cols-3 gap-6` sur le conteneur des fiches, et passez `max-w-2xl` à `max-w-5xl`

Plus d'informations sur la différence flexbox et gridlayout sur le blog [alsacréations](https://www.alsacreations.com/article/lire/1794-flexbox-ou-grid-layout.html)

---

## Ressources utiles

- [Flexbox — Tailwind docs](https://tailwindcss.com/docs/flex)
- [Grid — Tailwind docs](https://tailwindcss.com/docs/grid-template-columns)
- [Border Radius — Tailwind docs](https://tailwindcss.com/docs/border-radius)
- [Box Shadow — Tailwind docs](https://tailwindcss.com/docs/box-shadow)
