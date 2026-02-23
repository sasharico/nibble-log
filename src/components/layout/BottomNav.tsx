import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PlusCircle, BarChart2, User } from 'lucide-react'
import { useModal } from '../../contexts/ModalContext'
import { cn } from '../../lib/utils'

export function BottomNav() {
  const { openModal } = useModal()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-champagne-dark safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2 px-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors',
              isActive ? 'text-sage' : 'text-gray-400'
            )
          }
        >
          <LayoutDashboard size={22} />
          <span className="text-xs font-dm-sans font-medium">Dashboard</span>
        </NavLink>

        <button
          onClick={() => openModal()}
          className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-gray-400 hover:text-sage transition-colors"
        >
          <PlusCircle size={22} />
          <span className="text-xs font-dm-sans font-medium">Log Meal</span>
        </button>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors',
              isActive ? 'text-sage' : 'text-gray-400'
            )
          }
        >
          <BarChart2 size={22} />
          <span className="text-xs font-dm-sans font-medium">History</span>
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors',
              isActive ? 'text-sage' : 'text-gray-400'
            )
          }
        >
          <User size={22} />
          <span className="text-xs font-dm-sans font-medium">Profile</span>
        </NavLink>
      </div>
    </nav>
  )
}
