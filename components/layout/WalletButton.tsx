'use client'

import { Wallet } from 'lucide-react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'

export function WalletButton() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnect()}
        className="px-4 py-2 bg-surface border border-accent/30 rounded-lg hover:bg-surface/80 transition-colors flex items-center gap-2 font-mono text-sm"
      >
        <Wallet className="w-4 h-4" />
        {address.slice(0, 6)}...{address.slice(-4)}
      </button>
    )
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors flex items-center gap-2 font-medium"
    >
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </button>
  )
}
