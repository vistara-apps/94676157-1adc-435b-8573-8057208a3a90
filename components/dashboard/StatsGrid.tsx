'use client'

import { TrendingUp, Users, Zap, DollarSign } from 'lucide-react'

const stats = [
  {
    label: 'Total Value Locked',
    value: '$5.2M',
    change: '+12.5%',
    icon: DollarSign,
    positive: true,
  },
  {
    label: 'Active Agents',
    value: '127',
    change: '+8',
    icon: Users,
    positive: true,
  },
  {
    label: 'Avg. APY',
    value: '24.3%',
    change: '+3.2%',
    icon: TrendingUp,
    positive: true,
  },
  {
    label: 'Transactions/24h',
    value: '1,847',
    change: '+156',
    icon: Zap,
    positive: true,
  },
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-surface border border-fg/10 rounded-lg p-6 hover:border-accent/30 transition-colors"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-accent/10 rounded-lg">
              <stat.icon className="w-5 h-5 text-accent" />
            </div>
            <span
              className={`text-sm font-medium ${
                stat.positive ? 'text-success' : 'text-error'
              }`}
            >
              {stat.change}
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold font-mono">{stat.value}</p>
            <p className="text-sm text-fg/60">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
