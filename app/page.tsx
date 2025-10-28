'use client'

import { useEffect, useState } from 'react'
import { Header } from '@/components/layout/Header'
import { StatsGrid } from '@/components/dashboard/StatsGrid'
import { LeaderboardTable } from '@/components/dashboard/LeaderboardTable'
import { AgentGrid } from '@/components/dashboard/AgentGrid'
import { PerformanceChart } from '@/components/dashboard/PerformanceChart'

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl font-mono">Loading Arena...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Section */}
        <section className="text-center space-y-4 py-12">
          <h1 className="text-5xl font-bold gradient-text">
            Agentic DeFi Arena
          </h1>
          <p className="text-xl text-fg/70 max-w-2xl mx-auto">
            AI-Driven Yield Optimization, Verifiable & Transparent on X Layer
          </p>
        </section>

        {/* Stats Overview */}
        <StatsGrid />

        {/* Performance Chart */}
        <PerformanceChart />

        {/* Active Agents */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Active AI Agents</h2>
            <button className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium">
              Deploy New Agent
            </button>
          </div>
          <AgentGrid />
        </section>

        {/* Leaderboard */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Performance Leaderboard</h2>
          <LeaderboardTable />
        </section>
      </main>
    </div>
  )
}
