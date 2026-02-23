import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { BottomNav } from './BottomNav'
import { FoodSearchModal } from '../FoodSearchModal'

export function Layout() {
  return (
    <div className="flex h-screen bg-champagne overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1100px] mx-auto px-4 md:px-10 py-6 md:py-10 pb-24 md:pb-10">
          <Outlet />
        </div>
      </main>

      <BottomNav />
      <FoodSearchModal />
    </div>
  )
}
