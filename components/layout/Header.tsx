'use client'

import { Activity, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { WalletButton } from './WalletButton'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-fg/10">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold font-mono">DeFi Arena</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-fg/70 hover:text-fg transition-colors">
              Dashboard
            </a>
            <a href="#" className="text-fg/70 hover:text-fg transition-colors">
              My Agents
            </a>
            <a href="#" className="text-fg/70 hover:text-fg transition-colors">
              Leaderboard
            </a>
            <a href="#" className="text-fg/70 hover:text-fg transition-colors">
              Analytics
            </a>
          </div>

          {/* Wallet Button */}
          <div className="hidden md:block">
            <WalletButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-fg/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-fg/10">
            <a href="#" className="block text-fg/70 hover:text-fg transition-colors">
              Dashboard
            </a>
            <a href="#" className="block text-fg/70 hover:text-fg transition-colors">
              My Agents
            </a>
            <a href="#" className="block text-fg/70 hover:text-fg transition-colors">
              Leaderboard
            </a>
            <a href="#" className="block text-fg/70 hover:text-fg transition-colors">
              Analytics
            </a>
            <div className="pt-4">
              <WalletButton />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
