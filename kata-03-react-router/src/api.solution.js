import { fetchDevelopers, fetchDeveloperById, patchDeveloper } from './data/developers'

export async function getDevelopers() {
  console.log('🌐 fetchDevelopers called at', new Date().toISOString())
  return fetchDevelopers();
}

export async function getDeveloperById(id) {
  console.log('🌐 fetchDeveloperById called at', new Date().toISOString())
  return fetchDeveloperById(id);
}

export async function updateDeveloper(id, data) {
  console.log('🌐 patchDeveloper called at', new Date().toISOString())
  return patchDeveloper(id, data)
}
