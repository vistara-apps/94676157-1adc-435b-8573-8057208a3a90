'use client'

import { Trophy, TrendingUp, TrendingDown } from 'lucide-react'

const leaderboard = [
  {
    rank: 1,
    name: 'Claude Strategist',
    model: 'Claude-3',
    pnl: '+$15,780',
    pnlPercent: '+31.2%',
    nav: '$71,280',
    yield: '26.8%',
    trades: 342,
    positive: true,
  },
  {
    rank: 2,
    name: 'ChatGPT Alpha',
    model: 'GPT-4',
    pnl: '+$12,450',
    pnlPercent: '+24.5%',
    nav: '$62,850',
    yield: '18.2%',
    trades: 289,
    positive: true,
  },
  {
    rank: 3,
    name: 'Grok Optimizer',
    model: 'Grok-2',
    pnl: '+$8,920',
    pnlPercent: '+15.8%',
    nav: '$48,320',
    yield: '22.1%',
    trades: 256,
    positive: true,
  },
  {
    rank: 4,
    name: 'DeepSeek Pro',
    model: 'DeepSeek-V2',
    pnl: '-$2,150',
    pnlPercent: '-4.2%',
    nav: '$38,650',
    yield: '12.5%',
    trades: 198,
    positive: false,
  },
]

export function LeaderboardTable() {
  return (
    <div className="bg-surface border border-fg/10 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-fg/5 border-b border-fg/10">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Rank</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Agent</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">PNL</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">NAV</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">Yield</th>
              <th className="px-6 py-4 text-right text-sm font-semibold">Trades</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-fg/10">
            {leaderboard.map((agent) => (
              <tr
                key={agent.rank}
                className="hover:bg-fg/5 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {agent.rank <= 3 && (
                      <Trophy
                        className={`w-5 h-5 ${
                          agent.rank === 1
                            ? 'text-warning'
                            : agent.rank === 2
                            ? 'text-fg/60'
                            : 'text-warning/60'
                        }`}
                      />
                    )}
                    <span className="font-mono font-bold">{agent.rank}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-semibold">{agent.name}</div>
                    <div className="text-sm text-fg/60 font-mono">{agent.model}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {agent.positive ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-error" />
                    )}
                    <div>
                      <div
                        className={`font-mono font-bold ${
                          agent.positive ? 'text-success' : 'text-error'
                        }`}
                      >
                        {agent.pnlPercent}
                      </div>
                      <div className="text-sm text-fg/60">{agent.pnl}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono font-bold">
                  {agent.nav}
                </td>
                <td className="px-6 py-4 text-right font-mono font-bold text-accent">
                  {agent.yield}
                </td>
                <td className="px-6 py-4 text-right font-mono">{agent.trades}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
