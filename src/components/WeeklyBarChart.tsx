import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { DayStats } from '../types'

interface WeeklyBarChartProps {
  data: DayStats[]
  goal: number
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white rounded-2xl shadow-card-lg px-4 py-3 font-dm-sans border border-champagne-dark">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-base font-semibold text-hunter">
        {payload[0].value.toLocaleString()} <span className="text-xs font-normal text-gray-400">kcal</span>
      </p>
    </div>
  )
}

export function WeeklyBarChart({ data, goal }: WeeklyBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 16, right: 8, left: -16, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid vertical={false} stroke="#E8D9B5" strokeDasharray="4 4" />
        <XAxis
          dataKey="label"
          tick={{ fill: '#386641', fontSize: 12, fontFamily: 'DM Sans' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#386641', fontSize: 11, fontFamily: 'DM Sans' }}
          axisLine={false}
          tickLine={false}
          width={48}
          tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F2E8CF', radius: 8 }} />
        {goal > 0 && (
          <ReferenceLine
            y={goal}
            stroke="#386641"
            strokeDasharray="6 3"
            strokeWidth={1.5}
            label={{
              value: `Goal: ${goal.toLocaleString()}`,
              fill: '#386641',
              fontSize: 11,
              fontFamily: 'DM Sans',
              position: 'right',
            }}
          />
        )}
        <Bar dataKey="calories" radius={[8, 8, 0, 0]} maxBarSize={48}>
          {data.map((entry) => (
            <Cell
              key={entry.date}
              fill={entry.calories > goal && goal > 0 ? '#BC4749' : '#6A994E'}
              fillOpacity={0.9}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
