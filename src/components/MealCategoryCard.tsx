import { Plus, Trash2, Coffee, Utensils, UtensilsCrossed, Cookie } from 'lucide-react'
import { Meal, MealCategory } from '../types'
import { Badge } from './ui/badge'

interface MealCategoryCardProps {
  category: MealCategory
  meals: Meal[]
  onAdd: (category: MealCategory) => void
  onDelete: (id: string) => void
}

const categoryIcon: Record<MealCategory, React.ElementType> = {
  Breakfast: Coffee,
  Lunch: UtensilsCrossed,
  Dinner: Utensils,
  Snacks: Cookie,
}

const categoryColor: Record<MealCategory, string> = {
  Breakfast: 'bg-amber-100 text-amber-700',
  Lunch: 'bg-green-100 text-green-700',
  Dinner: 'bg-blue-100 text-blue-700',
  Snacks: 'bg-purple-100 text-purple-700',
}

export function MealCategoryCard({ category, meals, onAdd, onDelete }: MealCategoryCardProps) {
  const totalCals = meals.reduce((sum, m) => sum + m.calories, 0)
  const Icon = categoryIcon[category]

  return (
    <div className="bg-white rounded-3xl shadow-card p-7 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${categoryColor[category]}`}>
            <Icon size={20} />
          </div>
          <div>
            <h3 className="font-playfair font-semibold text-hunter text-lg leading-tight">
              {category}
            </h3>
            {meals.length > 0 && (
              <span className="text-sm font-dm-sans text-gray-400">
                {totalCals} kcal
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {meals.length > 0 && (
            <Badge variant="default" className="text-sm">
              {meals.length} item{meals.length !== 1 ? 's' : ''}
            </Badge>
          )}
          <button
            onClick={() => onAdd(category)}
            className="w-9 h-9 rounded-full bg-sage text-white flex items-center justify-center shadow-btn hover:bg-hunter transition-colors active:scale-95"
            title={`Add to ${category}`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Meal list */}
      {meals.length === 0 ? (
        <p className="text-base font-dm-sans text-gray-400 italic py-1">
          Nothing logged yet — add something!
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {meals.map((meal) => (
            <li
              key={meal.id}
              className="flex items-center justify-between bg-champagne rounded-xl px-4 py-3 group"
            >
              <div className="flex-1 min-w-0 mr-2">
                <span className="text-base font-dm-sans font-medium text-hunter truncate block">
                  {meal.name}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge variant="sage" className="text-sm">
                  {meal.calories} kcal
                </Badge>
                <button
                  onClick={() => onDelete(meal.id)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-brick hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Delete meal"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
