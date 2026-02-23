import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { DayStats } from '../types'
import { getPast7Days } from '../lib/utils'

export function useWeeklyStats() {
  const { user } = useAuth()
  const [stats, setStats] = useState<DayStats[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchStats = async () => {
      const dates = getPast7Days()
      const today = new Date().toISOString().split('T')[0]

      const days: DayStats[] = dates.map((dateStr) => {
        const d = new Date(dateStr + 'T00:00:00')
        const isToday = dateStr === today
        const label = isToday
          ? 'Today'
          : d.toLocaleDateString('en-US', { weekday: 'short' })
        return { date: dateStr, label, calories: 0 }
      })

      const { data } = await supabase
        .from('meals')
        .select('date, calories')
        .eq('user_id', user.id)
        .gte('date', dates[0])
        .lte('date', dates[dates.length - 1])

      if (data) {
        for (const meal of data) {
          const day = days.find((d) => d.date === meal.date)
          if (day) day.calories += meal.calories
        }
      }

      setStats(days)
      setLoading(false)
    }

    fetchStats()
  }, [user])

  return { stats, loading }
}
