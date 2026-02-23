import { useWeeklyStats } from '../hooks/useWeeklyStats'
import { useAuth } from '../contexts/AuthContext'
import { WeeklyBarChart } from '../components/WeeklyBarChart'
import { Badge } from '../components/ui/badge'

export function HistoryPage() {
  const { profile } = useAuth()
  const { stats, loading } = useWeeklyStats()

  const goal = profile?.daily_calorie_goal ?? 2000
  const totalWeek = stats.reduce((s, d) => s + d.calories, 0)
  const avgDay = stats.length > 0 ? Math.round(totalWeek / stats.length) : 0
  const daysOverGoal = stats.filter((d) => d.calories > goal && d.calories > 0).length

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold text-hunter">History</h1>
        <p className="font-dm-sans text-base text-gray-500 mt-2">Your intake over the past 7 days</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-card p-7 text-center">
          <div className="text-3xl font-bold font-playfair text-hunter">
            {totalWeek.toLocaleString()}
          </div>
          <div className="text-sm font-dm-sans text-gray-400 mt-1">Total kcal</div>
        </div>
        <div className="bg-white rounded-2xl shadow-card p-7 text-center">
          <div className="text-3xl font-bold font-playfair text-hunter">
            {avgDay.toLocaleString()}
          </div>
          <div className="text-sm font-dm-sans text-gray-400 mt-1">Daily avg</div>
        </div>
        <div className="bg-white rounded-2xl shadow-card p-7 text-center">
          <div className={`text-3xl font-bold font-playfair ${daysOverGoal > 0 ? 'text-brick' : 'text-sage'}`}>
            {daysOverGoal}
          </div>
          <div className="text-sm font-dm-sans text-gray-400 mt-1">Days over</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-white rounded-3xl shadow-card p-8">
        <h2 className="font-playfair text-2xl font-semibold text-hunter mb-5">Weekly Overview</h2>
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-4 border-sage border-t-transparent animate-spin" />
          </div>
        ) : (
          <WeeklyBarChart data={stats} goal={goal} />
        )}
      </div>

      {/* Day list */}
      <div className="bg-white rounded-3xl shadow-card p-8">
        <h2 className="font-playfair text-2xl font-semibold text-hunter mb-5">Day by Day</h2>
        {loading ? (
          <div className="space-y-3">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="h-14 bg-champagne rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {[...stats].reverse().map((day) => {
              const isOver = day.calories > goal && goal > 0
              const isEmpty = day.calories === 0
              const pct = goal > 0 ? Math.min((day.calories / goal) * 100, 100) : 0

              return (
                <li key={day.date} className="flex items-center gap-4 py-1">
                  <div className="w-24 shrink-0">
                    <p className="text-base font-dm-sans font-medium text-hunter">{day.label}</p>
                    <p className="text-sm text-gray-400 font-dm-sans">{day.date.slice(5).replace('-', '/')}</p>
                  </div>
                  <div className="flex-1 h-3 bg-champagne rounded-full overflow-hidden">
                    {!isEmpty && (
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isOver ? '#BC4749' : '#6A994E',
                        }}
                      />
                    )}
                  </div>
                  <div className="w-28 shrink-0 text-right">
                    {isEmpty ? (
                      <Badge variant="outline" className="text-sm">No data</Badge>
                    ) : (
                      <span className={`text-base font-semibold font-dm-sans ${isOver ? 'text-brick' : 'text-hunter'}`}>
                        {day.calories.toLocaleString()} kcal
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
