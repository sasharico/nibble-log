import { useAuth } from '../contexts/AuthContext'
import { useMeals } from '../hooks/useMeals'
import { useModal } from '../contexts/ModalContext'
import { CalorieRing } from '../components/CalorieRing'
import { MealCategoryCard } from '../components/MealCategoryCard'
import { MealCategory } from '../types'

const CATEGORIES: MealCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']

export function DashboardPage() {
  const { profile } = useAuth()
  const { mealsByCategory, totalCalories, deleteMeal, loading } = useMeals()
  const { openModal } = useModal()

  const goal = profile?.daily_calorie_goal ?? 2000
  const displayName = profile?.name ? profile.name.split(' ')[0] : null
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="flex flex-col gap-8">
      {/* Greeting */}
      <div>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-hunter">
          {displayName ? `Hey, ${displayName}!` : 'Dashboard'}
        </h1>
        <p className="font-dm-sans text-base text-gray-500 mt-2">{today}</p>
      </div>

      {/* Hero card — calorie ring */}
      <div className="bg-white rounded-3xl shadow-card-lg p-10 flex flex-col items-center">
        {loading ? (
          <div className="py-12 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-sage border-t-transparent animate-spin" />
          </div>
        ) : (
          <CalorieRing consumed={totalCalories} goal={goal} />
        )}
      </div>

      {/* Meal category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {CATEGORIES.map((cat) => (
          <MealCategoryCard
            key={cat}
            category={cat}
            meals={mealsByCategory[cat]}
            onAdd={(category) => openModal(category)}
            onDelete={deleteMeal}
          />
        ))}
      </div>
    </div>
  )
}
