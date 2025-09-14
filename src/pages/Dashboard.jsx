import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { TrendingUp, Package, DollarSign, Users, Calendar, Star } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function Dashboard() {
  const { state } = useApp()
  const { campaigns, orders, productIdeas } = state

  const totalRevenue = campaigns.reduce((sum, camp) => sum + camp.revenue, 0)
  const totalOrders = campaigns.reduce((sum, camp) => sum + camp.orders, 0)
  const activeCampaigns = campaigns.filter(camp => camp.status === 'active').length
  const topIdeas = productIdeas.slice(0, 3).sort((a, b) => b.votes - a.votes)

  const stats = [
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'Total Orders',
      value: totalOrders,
      icon: Package,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Active Campaigns',
      value: activeCampaigns,
      icon: TrendingUp,
      color: 'text-primary bg-primary/10'
    },
    {
      name: 'Product Ideas',
      value: productIdeas.length,
      icon: Star,
      color: 'text-accent bg-accent/10'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              Welcome back to DropForge
            </h1>
            <p className="text-text-secondary">
              Manage your limited edition drops and pre-order campaigns
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              to="/campaigns/new"
              className="btn-primary flex items-center space-x-2"
            >
              <Package className="w-4 h-4" />
              <span>Create Campaign</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Campaigns */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Active Campaigns</h2>
            <Link to="/campaigns" className="text-primary hover:text-primary/80">
              View all
            </Link>
          </div>
          
          <div className="space-y-4">
            {campaigns.filter(camp => camp.status === 'active').slice(0, 3).map((campaign) => (
              <div key={campaign.campaignId} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-text-primary">{campaign.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    campaign.type === 'drop' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {campaign.type}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>{campaign.orders} orders</span>
                  <span>${campaign.revenue.toLocaleString()}</span>
                </div>
                
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${Math.min((campaign.orders / campaign.maxUnits) * 100, 100)}%` }}
                  />
                </div>
                
                <div className="mt-2 flex items-center justify-between text-xs text-text-secondary">
                  <span>{campaign.orders}/{campaign.maxUnits} units</span>
                  <span>Ends {formatDistanceToNow(campaign.endDate, { addSuffix: true })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Product Ideas */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Top Product Ideas</h2>
            <Link to="/ideas" className="text-primary hover:text-primary/80">
              View all
            </Link>
          </div>
          
          <div className="space-y-4">
            {topIdeas.map((idea, index) => (
              <div key={idea.ideaId} className="flex items-start space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === 0 ? 'bg-yellow-100 text-yellow-800' :
                  index === 1 ? 'bg-gray-100 text-gray-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{idea.ideaText}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Users className="w-3 h-3 text-text-secondary" />
                    <span className="text-xs text-text-secondary">{idea.votes} votes</span>
                    <span className="text-xs text-text-secondary">•</span>
                    <span className="text-xs text-text-secondary">
                      {formatDistanceToNow(idea.createdAt, { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}