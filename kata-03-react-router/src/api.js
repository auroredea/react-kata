import { fetchDevelopers, fetchDeveloperById, patchDeveloper } from './data/developers'

// Cette couche isole les composants React de la source de données.
// Si on branchait une vraie API demain, on ne modifierait que ce fichier.

// // TODO exercice 1 : retourner la liste de tous les développeurs
// export async function getDevelopers() {
//   // Appeler fetchDevelopers()
// }
//
// // TODO exercice 1 : retourner un développeur par son id
// // id : string (vient de useParams)
// // HINT : penser à parseInt(id)...
// export async function getDeveloperById(id) {
//   // Appeler fetchDeveloperById(id)
// }
//
// // TODO exercice 1 : mettre à jour les données d'un développeur
// // data : objet partiel, ex: { favoriteRestaurant: 'Le nouveau resto' }
// export async function updateDeveloper(id, data) {
//   // Appeler patchDeveloper(id, data)
// }
