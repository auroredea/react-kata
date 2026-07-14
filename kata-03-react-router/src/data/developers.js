const developers = [
  {
    id: 1,
    name: 'Noel Kania',
    role: 'Backend',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    favoriteFood: 'Turque',
    favoriteRestaurant: 'Mumbai Café',
    bio: "C'est d'la m",
  },
  {
    id: 2,
    name: 'Paul Fayoux',
    role: 'Fullstack',
    avatarUrl: 'https://i.pravatar.cc/150?img=4',
    favoriteFood: "Epicé",
    favoriteRestaurant: 'Mumbai Café',
    bio: "J'ai tout cassé",
  },
  {
    id: 3,
    name: 'Aurore de Amaral',
    role: 'Frontend',
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    favoriteFood: 'Bowl Maikai',
    favoriteRestaurant: 'Mumbai Café',
    bio: "Midiiii",
  },
]

export function fetchDevelopers() {
  return developers
}

export function fetchDeveloperById(id) {
  const queryId = typeof id === "string" ? parseInt(id) : id
  return developers.find((dev) => dev.id === queryId)
}

export function patchDeveloper(id, data) {
  if (!data) throw new Error("invalid data")
  const queryId = typeof id === "string" ? parseInt(id) : id

  const devIndex = developers.findIndex((dev) => dev.id === queryId)

  if(devIndex === -1) throw new Error("no developers found")
  developers[devIndex] = {
    ...developers[devIndex],
    ...data
  }
  return undefined
}