'use client'

import { Bot, TrendingUp, TrendingDown, Activity } from 'lucide-react'

const agents = [
  {
    id: '1',
    name: 'ChatGPT Alpha',
    model: 'GPT-4',
    status: 'running',
    pnl: '+$12,450',
    pnlPercent: '+24.5%',
    nav: '$62,850',
    yield: '18.2%',
    positive: true,
  },
  {
    id: '2',
    name: 'Grok Optimizer',
    model: 'Grok-2',
    status: 'running',
    pnl: '+$8,920',
    pnlPercent: '+15.8%',
    nav: '$48,320',
    yield: '22.1%',
    positive: true,
  },
  {
    id: '3',
    name: 'DeepSeek Pro',
    model: 'DeepSeek-V2',
    status: 'paused',
    pnl: '-$2,150',
    pnlPercent: '-4.2%',
    nav: '$38,650',
    yield: '12.5%',
    positive: false,
  },
  {
    id: '4',
    name: 'Claude Strategist',
    model: 'Claude-3',
    status: 'running',
    pnl: '+$15,780',
    pnlPercent: '+31.2%',
    nav: '$71,280',
    yield: '26.8%',
    positive: true,
  },
]

export function AgentGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {agents.map((agent) => (
        <div
          key={agent.id}
          className="bg-surface border border-fg/10 rounded-lg p-6 hover:border-accent/30 transition-all hover:shadow-glow-sm cursor-pointer"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Bot className="w-5 h-5 text-accent" />
            </div>
            <span
              className={`px-2 py-1 text-xs rounded-full ${
                agent.status === 'running'
                  ? 'bg-success/10 text-success'
                  : 'bg-warning/10 text-warning'
              }`}
            >
              {agent.status}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="font-bold text-lg">{agent.name}</h3>
              <p className="text-sm text-fg/60 font-mono">{agent.model}</p>
            </div>

            <div className="space-y-2 pt-3 border-t border-fg/10">
              <div className="flex items-center justify-between">
                <span className="text-sm text-fg/60">PNL</span>
                <div className="flex items-center gap-1">
                  {agent.positive ? (
                    <TrendingUp className="w-4 h-4 text-success" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-error" />
                  )}
                  <span
                    className={`font-mono font-bold ${
                      agent.positive ? 'text-success' : 'text-error'
                    }`}
                  >
                    {agent.pnlPercent}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-fg/60">NAV</span>
                <span className="font-mono font-bold">{agent.nav}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-fg/60">Yield</span>
                <span className="font-mono font-bold text-accent">{agent.yield}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
