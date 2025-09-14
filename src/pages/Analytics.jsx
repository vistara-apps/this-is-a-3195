import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { TrendingUp, DollarSign, Package, Users, Calendar, Download } from 'lucide-react'

export default function Analytics() {
  const { state } = useApp()
  const { campaigns, orders } = state
  const [timeRange, setTimeRange] = useState('30d')

  // Calculate metrics
  const totalRevenue = campaigns.reduce((sum, camp) => sum + camp.revenue, 0)
  const totalOrders = campaigns.reduce((sum, camp) => sum + camp.orders, 0)
  const totalUnitsAvailable = campaigns.reduce((sum, camp) => sum + camp.maxUnits, 0)
  const totalUnitsSold = campaigns.reduce((sum, camp) => sum + camp.orders, 0)
  const conversionRate = totalUnitsAvailable > 0 ? (totalUnitsSold / totalUnitsAvailable * 100).toFixed(1) : 0

  const metrics = [
    {
      name: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      name: 'Total Orders',
      value: totalOrders.toLocaleString(),
      change: '+8.2%',
      changeType: 'positive',
      icon: Package
    },
    {
      name: 'Conversion Rate',
      value: `${conversionRate}%`,
      change: '+3.1%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      name: 'Active Campaigns',
      value: campaigns.filter(c => c.status === 'active').length,
      change: '+2',
      changeType: 'positive',
      icon: Calendar
    }
  ]

  const topCampaigns = campaigns
    .filter(c => c.revenue > 0)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Analytics</h1>
            <p className="text-text-secondary">
              Track performance and insights for your campaigns
            </p>
          </div>
          
          <div className="mt-4 sm:mt-0 flex items-center space-x-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="input-field w-auto"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            
            <button className="btn-outline flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{metric.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                    <span className="text-sm text-text-secondary ml-1">vs last period</span>
                  </div>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart Placeholder */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Revenue Over Time</h2>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-text-secondary mx-auto mb-2" />
              <p className="text-text-secondary">Revenue chart would appear here</p>
              <p className="text-sm text-text-secondary">Showing upward trend of ${totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Top Campaigns */}
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Top Performing Campaigns</h2>
          <div className="space-y-4">
            {topCampaigns.map((campaign, index) => (
              <div key={campaign.campaignId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-100 text-yellow-800' :
                    index === 1 ? 'bg-gray-100 text-gray-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">{campaign.title}</p>
                    <p className="text-sm text-text-secondary">{campaign.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text-primary">${campaign.revenue.toLocaleString()}</p>
                  <p className="text-sm text-text-secondary">
                    {((campaign.orders / campaign.maxUnits) * 100).toFixed(0)}% sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Campaign Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-medium text-text-secondary">Campaign</th>
                <th className="text-left py-3 px-2 font-medium text-text-secondary">Type</th>
                <th className="text-left py-3 px-2 font-medium text-text-secondary">Status</th>
                <th className="text-right py-3 px-2 font-medium text-text-secondary">Orders</th>
                <th className="text-right py-3 px-2 font-medium text-text-secondary">Revenue</th>
                <th className="text-right py-3 px-2 font-medium text-text-secondary">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr key={campaign.campaignId} className="border-b border-gray-100">
                  <td className="py-3 px-2">
                    <div>
                      <p className="font-medium text-text-primary">{campaign.title}</p>
                      <p className="text-sm text-text-secondary">{campaign.campaignId}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      campaign.type === 'drop' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {campaign.type}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      campaign.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : campaign.status === 'completed'
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right font-medium text-text-primary">
                    {campaign.orders}
                  </td>
                  <td className="py-3 px-2 text-right font-medium text-text-primary">
                    ${campaign.revenue.toLocaleString()}
                  </td>
                  <td className="py-3 px-2 text-right font-medium text-text-primary">
                    {((campaign.orders / campaign.maxUnits) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}