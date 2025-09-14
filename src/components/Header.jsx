import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Package, BarChart3, Lightbulb, Plus } from 'lucide-react'

export default function Header() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  if (isLanding) {
    return (
      <header className="fixed top-0 left-0 right-0 bg-surface/80 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Package className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-text-primary">DropForge</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-text-secondary hover:text-text-primary transition-colors">Features</a>
            <a href="#pricing" className="text-text-secondary hover:text-text-primary transition-colors">Pricing</a>
            <a href="#integration" className="text-text-secondary hover:text-text-primary transition-colors">Integration</a>
          </nav>
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
              Sign In
            </Link>
            <Link to="/dashboard" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <Package className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-text-primary">DropForge</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            to="/dashboard" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
              location.pathname === '/dashboard' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Campaigns</span>
          </Link>
          <Link 
            to="/analytics" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
              location.pathname === '/analytics' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </Link>
          <Link 
            to="/product-ideas" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
              location.pathname === '/product-ideas' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>Ideas</span>
          </Link>
        </nav>
        <Link to="/create-campaign" className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Campaign</span>
        </Link>
      </div>
    </header>
  )
}