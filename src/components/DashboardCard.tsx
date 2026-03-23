"use client"

interface DashboardCardProps {
  title: string
  value: number
  icon: React.ReactNode
  color: string
  change?: number
}

export default function DashboardCard({
  title,
  value,
  icon,
  color,
  change,
}: DashboardCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-5 shadow-lg ${color} text-white transition-transform hover:scale-[1.02] hover:shadow-xl`}
    >
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
      <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-white/5" />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <span className="text-sm font-medium uppercase tracking-wide opacity-90">
            {title}
          </span>
          <div className="rounded-xl bg-white/20 p-2">{icon}</div>
        </div>

        <div className="mt-4">
          <span className="text-3xl font-bold tracking-tight">
            R$ {value.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </span>
        </div>

        {change !== undefined && (
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                change >= 0 ? "bg-white/20" : "bg-black/20"
              }`}
            >
              {change >= 0 ? (
                <svg
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 11l5-5m0 0l5 5m-5-5v12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 13l-5 5m0 0l-5-5m5 5V6"
                  />
                </svg>
              )}
              {change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`}
            </span>
            <span className="text-xs opacity-70">vs mês anterior</span>
          </div>
        )}
      </div>
    </div>
  )
}
