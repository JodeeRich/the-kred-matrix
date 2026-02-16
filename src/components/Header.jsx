import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="text-lg font-bold text-text-primary">
              Kred <span className="font-normal text-text-secondary">AI Sandbox</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">Features</a>
            <a href="#agent-identity" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">ERC-8004</a>
            <a href="#agent-payments" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">x402</a>
            <a href="#design-sandbox" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">Design Sandbox</a>
            <a href="#how-it-works" className="text-sm font-medium text-text-secondary hover:text-primary transition-colors">How It Works</a>
            <a href="#waitlist" className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-full transition-colors">
              Join Waitlist
            </a>
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-primary">Features</a>
            <a href="#agent-identity" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-primary">ERC-8004</a>
            <a href="#agent-payments" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-primary">x402</a>
            <a href="#design-sandbox" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-primary">Design Sandbox</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-primary">How It Works</a>
            <a href="#waitlist" onClick={() => setMenuOpen(false)} className="block w-full text-center px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-full transition-colors">
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
