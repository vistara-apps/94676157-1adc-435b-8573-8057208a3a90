'use client'

import { BarChart3 } from 'lucide-react'

export function PerformanceChart() {
  const data = [
    { label: 'Mon', value: 65 },
    { label: 'Tue', value: 78 },
    { label: 'Wed', value: 82 },
    { label: 'Thu', value: 75 },
    { label: 'Fri', value: 88 },
    { label: 'Sat', value: 92 },
    { label: 'Sun', value: 85 },
  ]

  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <div className="bg-surface border border-fg/10 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-bold">Performance Overview</h3>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-sm bg-accent text-white rounded-md">
            7D
          </button>
          <button className="px-3 py-1 text-sm bg-surface border border-fg/10 rounded-md hover:bg-fg/5">
            30D
          </button>
          <button className="px-3 py-1 text-sm bg-surface border border-fg/10 rounded-md hover:bg-fg/5">
            90D
          </button>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-4">
        {data.map((item) => (
          <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full bg-surface rounded-t-lg overflow-hidden relative">
              <div
                className="bg-gradient-to-t from-accent to-accent/50 rounded-t-lg transition-all duration-500 hover:from-accent hover:to-accent/70"
                style={{
                  height: `${(item.value / maxValue) * 200}px`,
                }}
              />
            </div>
            <span className="text-xs text-fg/60 font-mono">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
