import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { Plus, TrendingUp, Users, DollarSign, Calendar, MoreVertical } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { state } = useApp()
  const { campaigns } = state

  const totalRevenue = campaigns.reduce((sum, campaign) => sum + campaign.currentRevenue, 0)
  const totalOrders = campaigns.reduce((sum, campaign) => sum + campaign.currentUnits, 0)
  const activeCampaigns = campaigns.filter(campaign => campaign.status === 'active').length

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">Dashboard</h1>
          <p className="text-text-secondary">Manage your product drops and pre-order campaigns</p>
        </div>
        <Link to="/create-campaign" className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0">
          <Plus className="w-4 h-4" />
          <span>New Campaign</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-text-primary">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-text-primary">{totalOrders}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Active Campaigns</p>
              <p className="text-2xl font-bold text-text-primary">{activeCampaigns}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Conversion Rate</p>
              <p className="text-2xl font-bold text-text-primary">23.4%</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">Your Campaigns</h2>
          <div className="flex items-center space-x-2">
            <select className="input-default text-sm py-2">
              <option>All Campaigns</option>
              <option>Active</option>
              <option>Completed</option>
              <option>Draft</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">
                      <Link to={`/campaigns/${campaign.id}`} className="hover:text-primary transition-colors">
                        {campaign.title}
                      </Link>
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      campaign.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      campaign.type === 'drop' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-accent/10 text-accent'
                    }`}>
                      {campaign.type}
                    </span>
                  </div>
                  <p className="text-text-secondary mb-3">{campaign.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{format(campaign.startDate, 'MMM d')} - {format(campaign.endDate, 'MMM d')}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-text-primary">{campaign.currentUnits}</span>
                      <span>/{campaign.maxUnits} sold</span>
                    </div>
                    <div>
                      <span className="font-semibold text-text-primary">${campaign.currentRevenue.toLocaleString()}</span>
                      <span> revenue</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <div className="text-right">
                    <div className="text-sm text-text-secondary mb-1">Progress</div>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full" 
                        style={{ width: `${(campaign.currentUnits / campaign.maxUnits) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-text-secondary mt-1">
                      {Math.round((campaign.currentUnits / campaign.maxUnits) * 100)}%
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {campaigns.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No campaigns yet</h3>
            <p className="text-text-secondary mb-4">Create your first product drop or pre-order campaign to get started.</p>
            <Link to="/create-campaign" className="btn-primary">
              Create Campaign
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}