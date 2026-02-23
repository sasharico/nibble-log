export type MealCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'

export interface Profile {
  id: string
  name: string | null
  daily_calorie_goal: number
  created_at: string
  updated_at: string
}

export interface Meal {
  id: string
  user_id: string
  name: string
  calories: number
  category: MealCategory
  date: string
  created_at: string
}

export interface FoodSearchResult {
  code: string
  name: string
  brand: string
  calories: number
  servingSize: string
}

export interface DayStats {
  date: string
  label: string
  calories: number
}
