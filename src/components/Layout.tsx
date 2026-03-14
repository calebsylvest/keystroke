import { Link, Outlet } from 'react-router-dom'
import SettingsModal from './SettingsModal'

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="h-14 border-b border-gray-200 bg-white flex items-center px-4">
        <div className="max-w-2xl mx-auto w-full flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold text-gray-900 tracking-tight hover:text-blue-600 transition-colors">
            Keystroke
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/lessons" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Lessons
            </Link>
            <SettingsModal />
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
