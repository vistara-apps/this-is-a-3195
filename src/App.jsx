import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Header from './components/Header'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import CampaignDetail from './pages/CampaignDetail'
import CreateCampaign from './pages/CreateCampaign'
import Analytics from './pages/Analytics'
import ProductIdeas from './pages/ProductIdeas'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/campaigns/:id" element={<CampaignDetail />} />
            <Route path="/create-campaign" element={<CreateCampaign />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/product-ideas" element={<ProductIdeas />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App