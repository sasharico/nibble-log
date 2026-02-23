import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { Meal, MealCategory } from '../types'
import { useAuth } from '../contexts/AuthContext'
import { getTodayString } from '../lib/utils'

interface AddMealData {
  name: string
  calories: number
  category: MealCategory
  date: string
}

export function useMeals(date?: string) {
  const { user } = useAuth()
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const targetDate = date ?? getTodayString()

  const fetchMeals = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('meals')
        .select('*')
        .eq('user_id', user.id)
        .eq('date', targetDate)
        .order('created_at', { ascending: true })
      if (error) throw error
      setMeals(data ?? [])
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [user, targetDate])

  useEffect(() => {
    fetchMeals()
  }, [fetchMeals])

  const addMeal = async (data: AddMealData) => {
    if (!user) throw new Error('Not authenticated')
    const { error } = await supabase.from('meals').insert({ ...data, user_id: user.id })
    if (error) throw error
    await fetchMeals()
  }

  const deleteMeal = async (id: string) => {
    const { error } = await supabase.from('meals').delete().eq('id', id)
    if (error) throw error
    setMeals((prev) => prev.filter((m) => m.id !== id))
  }

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0)

  const mealsByCategory = {
    Breakfast: meals.filter((m) => m.category === 'Breakfast'),
    Lunch: meals.filter((m) => m.category === 'Lunch'),
    Dinner: meals.filter((m) => m.category === 'Dinner'),
    Snacks: meals.filter((m) => m.category === 'Snacks'),
  }

  return { meals, loading, error, addMeal, deleteMeal, refetch: fetchMeals, totalCalories, mealsByCategory }
}
