import { useState } from 'react'
import DevCard from './DevCard.solution'

export default function DevList({ developers }) {
  const [selectedId, setSelectedId] = useState(null)

  function handleClick(id) {
    setSelectedId(prev => (prev === id ? null : id))
  }

  return (
      <div className="bg-gray-100 py-12 h-screen w-screen">
          <div className="max-w-2xl mx-auto px-4">
              <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
                  Annuaire des dev·es
              </h1>

              <div className="flex flex-col gap-6">
                  {developers.map(dev => (
                      <DevCard
                          key={dev.id}
                          developer={dev}
                          isSelected={dev.id === selectedId}
                          onClick={() => handleClick(dev.id)}
                      />
                  ))}
              </div>
          </div>
      </div>
  )}
