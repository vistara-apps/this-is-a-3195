import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Campaigns from './pages/Campaigns'
import CreateCampaign from './pages/CreateCampaign'
import Analytics from './pages/Analytics'
import ProductIdeas from './pages/ProductIdeas'
import CustomerView from './pages/CustomerView'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="max-w-6xl mx-auto px-5 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/campaigns/new" element={<CreateCampaign />} />
            <Route path="/campaigns/:id/edit" element={<CreateCampaign />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/ideas" element={<ProductIdeas />} />
            <Route path="/store/:campaignId" element={<CustomerView />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App