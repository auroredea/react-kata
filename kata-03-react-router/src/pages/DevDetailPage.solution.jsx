import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getDeveloperById, updateDeveloper } from '../api.solution'
import {cn} from "../classnames.js";

export default function DevDetailPage() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [newRestaurant, setNewRestaurant] = useState('')

  const { data: developer, isLoading, isError } = useQuery({
    queryKey: ['developer', id],
    queryFn: () => getDeveloperById(id),
  })

  const mutation = useMutation({
    mutationFn: (data) => updateDeveloper(id, data),
    onSuccess: () => {
      // Invalide le cache pour forcer un re-fetch avec les données à jour
      queryClient.invalidateQueries({ queryKey: ['developer', id] })
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (!newRestaurant.trim()) return
    mutation.mutate({ favoriteRestaurant: newRestaurant })
    setNewRestaurant('')
  }

    if (isLoading) return <p className="p-8">Chargement...</p>
    if (isError) return <p className="p-8 text-red-500">Une erreur est survenue.</p>

  const { name, role, avatarUrl, favoriteFood, favoriteRestaurant, bio } = developer

    return (
        <div className="max-w-150 mx-auto px-4 py-8">
            <Link to="/" className="text-gray-500 text-sm no-underline">
                ← Retour à la liste
            </Link>

            <article
                className="bg-white rounded-xl shadow-md p-6 mt-2"
            >

                <div className="flex items-start gap-4">
                    <img
                        src={avatarUrl}
                        alt={`Avatar de ${name}`}
                        className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex flex-col gap-2">
                        <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
                        <p className="text-sm text-gray-500">{role}</p>
                        <div className="flex gap-2 flex-wrap mt-1">
            <span className="bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded-full">
              🍜 {favoriteFood}
            </span>
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
              🍽️ {favoriteRestaurant}
            </span>
                        </div>
                    </div>
                </div>
                <p className={"mt-4 pt-4 border-t-blue-700 font-medium"}>
                    {bio}
                </p>
            </article>

            {/* Formulaire de mise à jour — useMutation + invalidateQueries */}
            <div className="mt-8 p-4 bg-white rounded-xl shadow-md">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Mettre à jour le restaurant favori
                </h2>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={newRestaurant}
                        onChange={e => setNewRestaurant(e.target.value)}
                        placeholder="Nouveau restaurant..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm outline-none"
                    />
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className={cn("px-4 py-2 rounded-4xl shadow-sm",
                            mutation.isPending
                                ? 'bg-gray-500 hover:cursor-not-allowed'
                                : 'bg-blue-400 text-white hover:cursor-pointer'
                        )}
                    >
                        {mutation.isPending ? 'Mise à jour...' : 'Mettre à jour'}
                    </button>
                </form>
            </div>
        </div>
    )
}
