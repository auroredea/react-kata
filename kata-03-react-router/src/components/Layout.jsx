import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
      <div className="bg-gray-100 py-12 h-full w-screen">
          <div className="max-w-2xl mx-auto px-4">
              <h1 className="text-center text-gray-900 mb-8">
                  <Link
                      to="/"
                      style={{ fontWeight: '600', color: '#111827', textDecoration: 'none', fontSize: '1rem' }}
                  >
                  <span className="text-3xl font-bold">👨‍💻 Annuaire des dev·es</span>
                  </Link>
              </h1>
              <main><Outlet /></main>
          </div>
      </div>
  )
}
