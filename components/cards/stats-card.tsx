interface StatsCardProps {
  title: string
  value: string | number
  subtext: string
  icon: React.ReactNode
  trend?: string
  bgColor?: string
}

export default function StatsCard({
  title,
  value,
  subtext,
  icon,
  trend,
  bgColor = 'bg-blue-50',
}: StatsCardProps) {
  return (
    <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      {/* Header dengan Icon */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600 font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
          <p className="text-xs text-gray-500 mt-2">{subtext}</p>
        </div>
        <div className={`p-3 rounded-lg ${bgColor}`}>{icon}</div>
      </div>

      {/* Trend */}
      {trend && (
        <div className="flex items-center gap-2 text-xs">
          <span className={trend.startsWith('+') ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
            {trend}
          </span>
          <span className="text-gray-500">vs last month</span>
        </div>
      )}
    </div>
  )
}
