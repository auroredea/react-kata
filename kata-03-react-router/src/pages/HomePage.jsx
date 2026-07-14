import { useState } from 'react' // sera utilisé à l'exercice 3
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom' // sera utilisé à l'exercice 4
import { getDevelopers } from '../api'
import DevCard from '../components/DevCard'
import {cn} from "../classnames.js";

// Rôles disponibles pour le filtre
const ROLES = ['all', 'Frontend', 'Backend', 'Fullstack']

export default function HomePage() {
  // TODO exercice 3 : déclarer un useState `filter` initialisé à 'all'

  // TODO exercice 2 : charger la liste des devs avec useQuery
  // HINT const { data: developers, isLoading, isError } = useQuery({ ... })

  // TODO exercice 2 : afficher "Chargement..." si isLoading est true et afficher "Une erreur est survenue." si isError est true
  // HINT : une composant React est une fonction qui renvoit un JSX

  // TODO exercice 3 : calculer la liste filtrée "filtered"
  // HINT : utiliser une variable filtered, qui sera votre "derived state"

  return (
      <div className="flex flex-col gap-6">
      {/* TODO exercice 3 : afficher les boutons de filtre */}
          <div className="flex flex-row gap-2 p-2 justify-around">
              <button
                  onClick={() => alert("changeme")}
                  className="px-4 py-2 rounded-4xl shadow-sm bg-gray-300 hover:bg-gray-500 text-gray-500 hover:text-gray-100 hover:cursor-pointer"
              >A CHANGER, en générer plusieurs par role</button>
          </div>

      {/* TODO exercice 4 : afficher la liste filtrée "filtered" */}
      {/* HINT Chaque <DevCard /> doit être wrappée dans un <Link to={`/dev/${dev.id}`}> */}
      {/* HINT : vérifier les props de <DevCard /> pour savoir ce que vous avez besoin de passer */}

    </div>
  )
}
