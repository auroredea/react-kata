// Version kata-03 : pas de onClick ni isSelected (la navigation est gérée par <Link> dans HomePage)
export default function DevCard({ developer }) {
  const { name, role, avatarUrl, favoriteFood, favoriteRestaurant, bio } = developer

  return (
      <article
          className="bg-white rounded-xl shadow-md p-6"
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
  )
}
