# Kata 2 — React : Props et useState

**Séance 1 — partie 2 | Durée estimée : ~30 min**

---

## Introduction : de jQuery à React

Avant les frameworks modernes, on manipulait le DOM directement avec JavaScript ou jQuery :

```javascript
// jQuery — afficher la bio au clic
$('#dev-list').on('click', '.card', function () {
  const id = $(this).data('id')
  $(this).find('.bio').show()
})
```

Ce code fonctionne — mais dès que la complexité augmente, on perd le fil : qui a modifié quoi dans le DOM ? Comment retirer la bio si on reclique ? Comment savoir quelle carte est ouverte ?

**React propose un modèle différent :**
Au lieu de *modifier* le DOM, on *décrit* ce que l'interface doit ressembler selon l'état courant. React s'occupe des mises à jour.

```jsx
// React — même résultat, modèle inversé
function DevCard({ developer, isSelected, onClick }) {
  return (
    <div onClick={onClick}>
      <h2>{developer.name}</h2>
      {isSelected && <p>{developer.bio}</p>}
    </div>
  )
}
```

La question n'est plus *"comment modifier le DOM"* mais *"quel est l'état, et que doit-on afficher pour cet état ?"*

### Le cycle de vie simplifié

1. **Montage** — React appelle la fonction composant pour la première fois et insère le JSX dans le DOM
2. **Re-rendu** — chaque fois qu'un `state` ou une `prop` change, React rappelle la fonction et met à jour uniquement les parties du DOM qui ont changé
3. **Démontage** — quand le composant disparaît de l'interface, React le retire du DOM

### Props vs State

|  | Props | State |
|---|---|---|
| Qui le contrôle ? | Le composant parent | Le composant lui-même |
| Peut changer depuis l'intérieur ? | Non | Oui, via le setter de `useState` |
| Déclenche un re-rendu ? | Oui, si le parent re-rend | Oui, à chaque changement |

---

## Objectif du kata

Implémenter deux composants React :
- `DevCard` — affiche les informations d'un développeur (props uniquement, pas de state)
- `DevList` — gère l'état de sélection et affiche la liste (props + `useState`)

---

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173).
Vous verrez le titre de l'annuaire mais aucune fiche — c'est normal, les composants sont vides.

---

## Exercices

### Dans `DevCard.jsx`

**Exercice 1** — Affichez l'avatar, le nom et le rôle depuis les props.

**Exercice 2** — Affichez le plat favori et le restaurant comme badges.

### Dans `DevList.jsx`

**Exercice 3** — Déclarez un state `selectedId` initialisé à `null` avec `useState`.

**Exercice 4** — Passez un handler `onClick` à chaque `DevCard`. Au clic, mettez à jour `selectedId` avec l'id du dev cliqué.

### De retour dans `DevCard.jsx`

**Exercice 5** — Affichez la bio seulement si `isSelected` est `true`.

**Exercice 6 (Bonus, dans `DevList.jsx`)** — Toggle : si on reclique sur la carte déjà sélectionnée, remettez `selectedId` à `null`.

---

## À observer

Installez les **React DevTools** dans votre navigateur (extension Chrome/Firefox).
Cliquez sur une carte et regardez le state de `DevList` changer en temps réel dans l'inspecteur de composants.


## Takeaway

### À retenir pour ce kata

| Situation                                                                       | Bonne pratique                                                                                               |
|---------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| Créer un composant ou un hook, doit être "pure function"                        | Facile à comprendre et permet à React d'optimiser ceux-ci                                                    |
| React appelle les composants et les hooks                                       | Ne jamais appeler un composant ou un hook directement, utiliser JSX et appeler les hooks dans les composants |
| Une valeur dépend d'un state existant qui ne se met à jour que celle-ci         | Dérivez-la, ne créez pas un second state                                                                     |
| Plusieurs composants ont besoin du même state                                   | Levez-le dans leur parent commun le plus proche                                                              |
| Trop de props partagés entre plusieurs enfants et leurs enfants (prop drilling) | Repensez la composition *avant* de sortir le contexte                                                        |

### Aller plus loin
- [La documentation de React](https://react.dev/reference/react)
- [Prop drilling par Kent C. Dodds](https://kentcdodds.com/blog/prop-drilling)
- [useRef/useCallback et le futur avec React 19 par Dominik Dorfmeister](https://tkdodo.eu/blog/ref-callbacks-react-19-and-the-compiler)