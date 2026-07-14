import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getDeveloperById, updateDeveloper } from '../api'

export default function DevDetailPage() {
  // State local pour le formulaire (UI state, pas server state)
  const [newRestaurant, setNewRestaurant] = useState('')

  // TODO exercice 5 : récupérer l'id depuis l'URL
  // HINT const { id } = useParams()

  // TODO exercice 5 : charger le développeur avec useQuery
  // queryKey : ['developer', id]   ← l'id est dans la clé pour que chaque dev ait son propre cache
  // queryFn  : () => getDeveloperById(id)

  // TODO exercice 5 : gérer les états isLoading et isError

  // TODO exercice 7 : récupérer le queryClient avec useQueryClient()
  // const queryClient = useQueryClient()

  // TODO exercice 7 : créer une mutation avec useMutation
  // mutationFn : (data) => updateDeveloper(id, data)
  // onSuccess  : appeler queryClient.invalidateQueries({ queryKey: ['developer', id] })

  // TODO exercice 7 : implémenter handleSubmit
  // - e.preventDefault()
  // - si newRestaurant est vide, ne rien faire
  // - appeler mutation.mutate({ favoriteRestaurant: newRestaurant })
  // - réinitialiser newRestaurant à ''

  return (
      <div className="max-w-150 mx-auto px-4 py-8">
      {/* TODO : lien retour vers / */}
      {/* HINT : <Link to="/">...</Link>*/}

      {/* TODO exercice 5 : afficher les informations du développeur */}
      {/* HINT : reprendre les infos affichées dans <DevCard />*/}

      {/* TODO exercice 7 : formulaire de mise à jour du restaurant favori */}
        <div className="mt-8 p-4 bg-white rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Mettre à jour le restaurant favori
          </h2>
          <form onSubmit={() => alert("changeme")} className="flex gap-2">
            {/* Input texte (<input type="text">) lié à newRestaurant + bouton "Mettre à jour" */}
            {/* Désactiver le bouton (<button>) et afficher "Mise à jour..." pendant mutation.isPending */}
          </form>
        </div>
      </div>
  )
}
