// Props attendues :
// - developer : { id, name, role, avatarUrl, favoriteFood, favoriteRestaurant, bio }
// - isSelected : boolean — true si cette carte est la carte active
// - onClick    : function — appelée quand l'utilisateur clique sur la carte

export default function DevCard({ developer, isSelected, onClick }) {
  return (
    <article
      onClick={onClick}
      className="bg-white rounded-xl shadow-md p-6"
    >
      <div className="flex items-start gap-4">
        {/* TODO exercice 1 : afficher l'avatar (style <img> suggéré : w-16 h-16 rounded-full object-cover flex-shrink-0) */}

        <div className="flex flex-col gap-2">
          {/* TODO exercice 1 : afficher le nom (style suggéré : text-xl font-semibold text-gray-900) */}

          {/* TODO exercice 1 : afficher le rôle (style suggéré : text-sm text-gray-500) */}

          <div className="flex gap-2 flex-wrap mt-1">
            {/* TODO exercice 2 : badge plat favori (style suggéré : bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded-full) */}

            {/* TODO exercice 2 : badge restaurant favori (style suggéré : bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full) */}
          </div>
        </div>
      </div>

      {/* TODO exercice 5 : afficher la bio seulement si isSelected est true (style suggéré : mt-4 pt-4 border-t-blue-700 font-medium) */}
    </article>
  )
}
