import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getDevelopers } from '../api.solution'
import DevCard from '../components/DevCard'
import {cn} from "../classnames.js";

const ROLES = ['all', 'Frontend', 'Backend', 'Fullstack']

export default function HomePage() {
  const [filter, setFilter] = useState('all')

  const { data: developers, isLoading, isError } = useQuery({
    queryKey: ['developers'],
    queryFn: getDevelopers,
  })

  if (isLoading) return <p className="p-8">Chargement...</p>
  if (isError) return <p className="p-8 text-red-500">Une erreur est survenue.</p>

  const filtered = filter === 'all'
    ? developers
    : developers.filter(dev => dev.role === filter)

  return (
    <div className="flex flex-col gap-6">
        <div className="flex flex-row gap-2 p-2 justify-around">
        {/* Boutons de filtre — useState (UI state) combiné à useQuery (server state) */}
        {ROLES.map(role => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            className={cn("px-4 py-2 rounded-4xl shadow-sm",
                "bg-gray-300 hover:bg-gray-500 text-gray-500 hover:text-gray-100 hover:cursor-pointer",
                role === filter ?? "bg-blue-400 text-white"
            )}
          >
            {role === 'all' ? 'Tous' : role}
          </button>
        ))}
        </div>

        {filtered.map(dev => (
            <Link
                key={dev.id}
                to={`/dev/${dev.id}`}
                className="decoration-0 mb-3"
            >
            <DevCard
                developer={dev}
            />
            </Link>
        ))}
    </div>
  )
}
