# Kata 3 — React Router et Tanstack Query

**Séance 2 | Durée estimée : ~1h30**

---

## Introduction

> Dans le **Kata 2**, on a vu React, une librairie _(I :love: anglicisms)_ pour faire des interfaces web. On écrit des composants qui sont des fonctions qui retournent du JSX (syntaxe JS qui ressemble à du HTML). 
> On déclare l'état de ces composants et ses changements et React se charge de générer le DOM correspondant.

### 1. La performance aujourd'hui

Une app React moderne fait souvent plusieurs requêtes réseau : liste, détail, utilisateur courant… Si on refait la même requête à chaque navigation, l'utilisateur attend inutilement et le serveur reçoit des requêtes redondantes.
Il faut donc savoir débugguer le DevTools (F12) et l'onglet Network.

**Ce que vous allez observer dans ce kata :**
- Naviguer vers une fiche déjà visitée → **0 nouvelle requête** (Tanstack Query retourne le cache)
- Soumettre le formulaire de mise à jour → **1 nouvelle requête** déclenchée par `invalidateQueries`

### 2. React Router — l'URL comme source de vérité

Dans le kata 2, on a géré la navigation avec un `useState`. C'est suffisant pour commencer à jouer avec React, mais ça casse le bouton retour du navigateur, les favoris, et le partage de liens.

**React Router** synchronise l'état de navigation avec une URL :

```jsx
// L'URL /dev/3 charge automatiquement la fiche du dev 3
{ path: 'dev/:id', element: <DevDetailPage /> }
```

Pour naviguer : `<Link to="/dev/3">` au lieu d'un `onClick` qui modifie un state.
Pour lire l'id dans un composant, il suffit de faire : `const { id } = useParams()`.

### 3. Tanstack Query — le cache intelligent

`useQuery` déclenche une requête GET et gère son cache en une seule ligne :

```jsx
const { data, isLoading, isError } = useQuery({
  queryKey: ['developer', id],   // clé unique de cache
  queryFn: () => getDeveloperById(id),
})
```

Deux composants qui demandent la même `queryKey` reçoivent le même cache — la requête n'est faite qu'une fois.

`useQuery` est un hook React. 

>Un Hook React est une fonction qui :
>
>- Commence par le préfixe `use`
>- Peut appeler d'autres Hooks (`useState`, `useEffect`)
>- Déclenche des rendus React du composant appelant

**`useMutation` + `invalidateQueries`** déclenche une requête POST/PUT/... (quand on modifie une donnée côté serveur).
Il faut invalider le cache pour forcer un re-fetch pour avoir les données à jour.

```jsx
const mutation = useMutation({
  mutationFn: (data) => updateDeveloper(id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['developer', id] })
    // → visible dans l'onglet Network : une nouvelle requête apparaît
  },
})
```

> Pour résumer, `useQuery` gère un état serveur synchronisé et mis en cache, 
> `useMutation` gère une action ponctuelle (appel à `mutate`) qui, peut forcer à un prochain `useQuery` de rafraîchir ses données.

**Server state vs UI state :**
Tanstack Query gère le *server state* (données qui viennent d'une API).
`useState` gère l'*UI state* (état local de l'interface, comme un filtre ou un champ de formulaire).
Les deux coexistent — c'est ce que vous allez implémenter dans `HomePage`.

---

## Objectif du kata

Améliorer notre app d'annuaire des dev·es et ajouter la possibilité de modifier leur restaurant favori, via trois composants principaux:
- `HomePage` — liste des dev·es avec filtre par rôle contenant `DevCard` fait auparavant (useState + useQuery)
- `DevDetailPage` — fiche détaillée avec mise à jour du restaurant favori (useMutation + invalidateQueries)

---

## Utiliser les fichiers solution

Chaque fichier à implémenter a un fichier `.solution` correspondant (ex: `api.solution.js`, `HomePage.solution.jsx`).

Ces fichiers sont des **références** — à consulter pour se débloquer ou vérifier l'implémentation.

**Important :** les fichiers solution importent depuis `../api` (votre implémentation). 
Pour voir l'app tourner avec les solutions, commencer par compléter l'exercice 1 (`api.js`) — c'est le prérequis pour que toutes les pages fonctionnent.

---

## Démarrage

Installer le plugin des react tools : [chrome/chromium](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) / [firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).
L'app affiche un layout vide avec un titre et un bouton — les pages sont à implémenter.

---

## Exercices

### Dans `api.js`

**Exercice 1** — Implémenter `getDevelopers`, `getDeveloperById`, et `updateDeveloper` en appelant les fonctions correspondantes de `data/developers.js`.

### Dans `pages/HomePage.jsx`

**Exercice 2** — Utiliser `useQuery` avec la clé `['developers']` pour charger la liste. Gérer les états `isLoading` et `isError`.

**Exercice 3** — Ajouter un filtre (button) par rôle avec `useState`, qui s'appellera `filter`. Calculer la liste filtrée (appelée `filtered`) en combinant le state local et les données de la query. Il faut aussi rajouter un style CSS dynamique si le role sélectionné est celui du state. S'aider de la fonction `cn()` dans classnames.js pour interpoler des classes. Ex: `classname={cn("text-xl", role === select ?? "bg-red-200")}`

**Exercice 4** — Entourer chaque `DevCard` d'un `<Link to={`/dev/${dev.id}`}>` pour rendre les fiches cliquables.

### Dans `pages/DevDetailPage.jsx`

**Exercice 5** — Lire l'id depuis l'URL avec `useParams`. Charger le développeur avec `useQuery` (clé : `['developer', id]`).

**Exercice 6 — Observer le cache dans Tanstack Query Devtools**
Vérifier dans le tanstack devtools pour vérifier que le cache n'a pas été invalidé et qu'il ne causera pas d'autres appels réseau :
* Cliquer sur la query concernée dans le panneau TanStack Devtools.
* Regarder le détail : `dataUpdatedAt`, `status`, et surtout le Data Explorer qui montre la donnée actuelle en cache.
* Revenir dans la page précédente
* Si `dataUpdatedAt` ne change pas entre deux refresh → c'est bien le cache qui est utilisé, pas un nouvel appel.
* Si l'on fait un refresh complet de la page, regarder aussi le détail. Est-ce que `dataUpdatedAt` est mis à jour cette fois ?

On ne testera pas ici avec un vrai appel réseau, mais le comportement sera le même (on peut s'appuyer aussi des console.log présents si l'on regarde la solution du fichier `api.solution.js`)

**Exercice 7** — Implémenter le formulaire de mise à jour du restaurant favori avec `useMutation`.

**Exercice 8 — Observer l'invalidation dans Tanstack Query Devtools**
Soumettez le formulaire et observez dans la devtools qu'une nouvelle requête est déclenchée — même si la fiche était en cache.

**Exercice 9 (Bonus)** — Ajoutez `staleTime: 30_000` sur un `useQuery`. Observez qu'aucune requête n'est faite pendant 30 secondes, même après un retour sur la page.

---

## Ressources utiles

- [React Router — useParams](https://reactrouter.com/en/main/hooks/use-params)
- [React Router — Link](https://reactrouter.com/en/main/components/link)
- [Tanstack Query — useQuery](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)
- [Tanstack Query — useMutation](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)
- [Tanstack Query — invalidateQueries](https://tanstack.com/query/latest/docs/reference/QueryClient#queryclientinvalidatequeries)
