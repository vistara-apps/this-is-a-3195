import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Package, Plus, Calendar, DollarSign, TrendingUp, MoreVertical, Edit, Trash2, ExternalLink } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'

export default function Campaigns() {
  const { state, dispatch } = useApp()
  const { campaigns } = state
  const [filter, setFilter] = useState('all')

  const filteredCampaigns = campaigns.filter(campaign => {
    if (filter === 'all') return true
    if (filter === 'active') return campaign.status === 'active'
    if (filter === 'completed') return campaign.status === 'completed'
    if (filter === 'draft') return campaign.status === 'draft'
    return true
  })

  const handleDeleteCampaign = (campaignId) => {
    if (window.confirm('Are you sure you want to delete this campaign?')) {
      dispatch({ type: 'DELETE_CAMPAIGN', payload: campaignId })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Campaigns</h1>
            <p className="text-text-secondary">
              Manage your product drops and pre-order campaigns
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Link to="/campaigns/new" className="btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Campaign</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Campaigns' },
            { key: 'active', label: 'Active' },
            { key: 'completed', label: 'Completed' },
            { key: 'draft', label: 'Draft' }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === filterOption.key
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-primary hover:bg-gray-200'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign) => (
          <div key={campaign.campaignId} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  campaign.type === 'drop' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {campaign.type}
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  campaign.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : campaign.status === 'completed'
                    ? 'bg-gray-100 text-gray-600'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {campaign.status}
                </span>
              </div>
              
              <div className="relative">
                <button className="p-1 rounded-md hover:bg-gray-100">
                  <MoreVertical className="w-4 h-4 text-text-secondary" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {campaign.title}
            </h3>
            
            <p className="text-sm text-text-secondary mb-4 line-clamp-2">
              {campaign.description}
            </p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-text-secondary mb-1">
                <span>{campaign.orders} orders</span>
                <span>{campaign.orders}/{campaign.maxUnits} units</span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${Math.min((campaign.orders / campaign.maxUnits) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    ${campaign.revenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-text-secondary">Revenue</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {format(campaign.endDate, 'MMM dd')}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {formatDistanceToNow(campaign.endDate, { addSuffix: true })}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
              <Link
                to={`/store/${campaign.campaignId}`}
                className="flex-1 btn-outline flex items-center justify-center space-x-2 text-xs"
              >
                <ExternalLink className="w-3 h-3" />
                <span>View Store</span>
              </Link>
              
              <Link
                to={`/campaigns/${campaign.campaignId}/edit`}
                className="flex-1 btn-secondary flex items-center justify-center space-x-2 text-xs"
              >
                <Edit className="w-3 h-3" />
                <span>Edit</span>
              </Link>
              
              <button
                onClick={() => handleDeleteCampaign(campaign.campaignId)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="card text-center py-12">
          <Package className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No campaigns found
          </h3>
          <p className="text-text-secondary mb-6">
            Get started by creating your first campaign
          </p>
          <Link to="/campaigns/new" className="btn-primary">
            Create Campaign
          </Link>
        </div>
      )}
    </div>
  )
}