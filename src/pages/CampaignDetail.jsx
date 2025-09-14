import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { ArrowLeft, Calendar, DollarSign, Users, Share2, Edit3, TrendingUp } from 'lucide-react'
import { format } from 'date-fns'

export default function CampaignDetail() {
  const { id } = useParams()
  const { state } = useApp()
  
  const campaign = state.campaigns.find(c => c.id === id)
  const campaignOrders = state.orders.filter(order => order.campaignId === id)

  if (!campaign) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Campaign not found</h1>
          <Link to="/dashboard" className="btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    )
  }

  const progressPercentage = (campaign.currentUnits / campaign.maxUnits) * 100
  const daysRemaining = Math.ceil((campaign.endDate - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-4xl font-bold text-text-primary">{campaign.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              campaign.status === 'active' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              {campaign.status}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              campaign.type === 'drop' 
                ? 'bg-primary/10 text-primary' 
                : 'bg-accent/10 text-accent'
            }`}>
              {campaign.type}
            </span>
          </div>
          <p className="text-text-secondary">{campaign.description}</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="btn-secondary flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="btn-outline flex items-center space-x-2">
            <Edit3 className="w-4 h-4" />
            <span>Edit</span>
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Campaign Stats */}
          <div className="card">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Campaign Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-text-primary mb-1">{campaign.currentUnits}</div>
                <div className="text-text-secondary">Units Sold</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl font-bold text-text-primary mb-1">${campaign.currentRevenue.toLocaleString()}</div>
                <div className="text-text-secondary">Revenue</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-text-primary mb-1">{Math.round(progressPercentage)}%</div>
                <div className="text-text-secondary">Progress</div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Recent Orders</h2>
            {campaignOrders.length > 0 ? (
              <div className="space-y-4">
                {campaignOrders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-semibold text-text-primary">Order #{order.id}</div>
                      <div className="text-sm text-text-secondary">
                        {order.variant} • {format(order.createdAt, 'MMM d, yyyy')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-text-primary">${order.price}</div>
                      <div className={`text-sm ${
                        order.status === 'confirmed' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {order.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-text-secondary">
                No orders yet
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Campaign Progress */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-secondary">Units Sold</span>
                  <span className="font-semibold text-text-primary">{campaign.currentUnits}/{campaign.maxUnits}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-accent h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              {campaign.fundingGoal > 0 && (
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-text-secondary">Funding Goal</span>
                    <span className="font-semibold text-text-primary">
                      ${campaign.currentRevenue.toLocaleString()}/${campaign.fundingGoal.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-primary h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${Math.min((campaign.currentRevenue / campaign.fundingGoal) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Campaign Details */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Campaign Details</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Calendar className="w-4 h-4 text-text-secondary" />
                <div>
                  <div className="text-sm text-text-secondary">Duration</div>
                  <div className="font-semibold text-text-primary">
                    {format(campaign.startDate, 'MMM d')} - {format(campaign.endDate, 'MMM d, yyyy')}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <DollarSign className="w-4 h-4 text-text-secondary" />
                <div>
                  <div className="text-sm text-text-secondary">Price</div>
                  <div className="font-semibold text-text-primary">${campaign.pricingTiers[0].price}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-4 h-4 text-text-secondary" />
                <div>
                  <div className="text-sm text-text-secondary">Max Units</div>
                  <div className="font-semibold text-text-primary">{campaign.maxUnits}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Remaining */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Time Remaining</h3>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {daysRemaining > 0 ? daysRemaining : 0}
              </div>
              <div className="text-text-secondary">
                {daysRemaining > 1 ? 'days' : daysRemaining === 1 ? 'day' : 'Campaign ended'}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="btn-primary w-full">View Storefront</button>
              <button className="btn-outline w-full">Download Orders</button>
              <button className="btn-secondary w-full">Duplicate Campaign</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}