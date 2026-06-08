import DevCard from './DevCard'

// Ce composant reçoit le tableau de développeurs en props
// et gère l'état de sélection (quelle fiche est ouverte)

export default function DevList({ developers }) {
  // TODO exercice 3 : déclarer un state selectedId initialisé à null

  // TODO exercice 4 : créer une fonction handleClick(id) qui appelle setSelectedId(id)
  // BONUS exercice 6 : si l'id reçu est déjà selectedId, remettre à null (toggle)

  return (
      <div className="bg-gray-100 py-12 h-screen w-screen">
          <div className="max-w-2xl mx-auto px-4">
              <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
                  Annuaire des dev·es
              </h1>

              <div className="flex flex-col gap-6">
              {/* TODO exercice 4-5 : map sur developers et rendre un DevCard par dev (penser au prop key) */}
              </div>
          </div>
      </div>
  )}
