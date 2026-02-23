import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PlusCircle, BarChart2, User } from 'lucide-react'
import { useModal } from '../../contexts/ModalContext'
import { cn } from '../../lib/utils'

const navLinkClass = (isActive: boolean) =>
  cn(
    'flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-dm-sans font-medium transition-all',
    isActive ? 'bg-sage text-white shadow-btn' : 'text-hunter hover:bg-champagne'
  )

export function Sidebar() {
  const { openModal } = useModal()

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 bg-white border-r border-champagne-dark h-screen sticky top-0">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-champagne-dark">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-sage flex items-center justify-center shadow-btn">
            <span className="text-white text-base font-bold font-playfair">N</span>
          </div>
          <span className="font-playfair text-xl font-bold text-hunter">NibbleLog</span>
        </div>
      </div>

      {/* Nav — order: Dashboard, Log Meal, History, Profile */}
      <nav className="flex-1 px-3 py-6 flex flex-col gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) => navLinkClass(isActive)}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <button
          onClick={() => openModal()}
          className={navLinkClass(false)}
        >
          <PlusCircle size={18} />
          Log Meal
        </button>

        <NavLink
          to="/history"
          className={({ isActive }) => navLinkClass(isActive)}
        >
          <BarChart2 size={18} />
          History
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) => navLinkClass(isActive)}
        >
          <User size={18} />
          Profile
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-champagne-dark">
        <p className="text-sm text-gray-400 font-dm-sans">Track what you eat.</p>
      </div>
    </aside>
  )
}
