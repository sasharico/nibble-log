interface CalorieRingProps {
  consumed: number
  goal: number
  size?: number
  strokeWidth?: number
}

export function CalorieRing({ consumed, goal, size = 180, strokeWidth = 14 }: CalorieRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progress = goal > 0 ? Math.min(consumed / goal, 1) : 0
  const strokeDashoffset = circumference - progress * circumference
  const isOverLimit = consumed > goal

  const ringColor = isOverLimit ? '#BC4749' : '#6A994E'
  const textColor = isOverLimit ? 'text-brick' : 'text-hunter'

  const remaining = goal - consumed

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          style={{ transform: 'rotate(-90deg)' }}
          className="absolute inset-0"
        >
          {/* Track */}
          <circle
            stroke="#E5DFC8"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {/* Progress */}
          <circle
            stroke={ringColor}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            r={radius}
            cx={size / 2}
            cy={size / 2}
            style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(.4,2,.6,1), stroke 0.3s ease' }}
          />
        </svg>
        {/* Center text */}
        <div className="relative text-center z-10">
          <div className={`text-4xl font-bold font-playfair ${textColor} leading-none`}>
            {consumed.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 font-dm-sans mt-1 uppercase tracking-wide">
            kcal eaten
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-8 font-dm-sans">
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wide">Goal</div>
          <div className="text-lg font-semibold text-hunter">{goal.toLocaleString()}</div>
        </div>
        <div className="w-px h-8 bg-champagne-dark" />
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            {isOverLimit ? 'Over by' : 'Remaining'}
          </div>
          <div className={`text-lg font-semibold ${isOverLimit ? 'text-brick' : 'text-hunter'}`}>
            {Math.abs(remaining).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  )
}
