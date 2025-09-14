import React from 'react'
import { useApp } from '../contexts/AppContext'
import { TrendingUp, DollarSign, Users, Package, Eye, ShoppingCart } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export default function Analytics() {
  const { state } = useApp()
  const { campaigns, orders } = state

  // Calculate metrics
  const totalRevenue = campaigns.reduce((sum, campaign) => sum + campaign.currentRevenue, 0)
  const totalOrders = campaigns.reduce((sum, campaign) => sum + campaign.currentUnits, 0)
  const activeCampaigns = campaigns.filter(campaign => campaign.status === 'active').length
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  // Mock data for charts
  const revenueData = [
    { month: 'Jan', revenue: 12000, orders: 80 },
    { month: 'Feb', revenue: 18000, orders: 120 },
    { month: 'Mar', revenue: 15000, orders: 95 },
    { month: 'Apr', revenue: 22000, orders: 140 },
    { month: 'May', revenue: 28000, orders: 180 },
    { month: 'Jun', revenue: totalRevenue, orders: totalOrders }
  ]

  const campaignTypeData = [
    { name: 'Drops', value: campaigns.filter(c => c.type === 'drop').length, color: '#3B82F6' },
    { name: 'Pre-orders', value: campaigns.filter(c => c.type === 'preorder').length, color: '#10B981' }
  ]

  const topCampaigns = campaigns
    .sort((a, b) => b.currentRevenue - a.currentRevenue)
    .slice(0, 5)

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-2">Analytics</h1>
        <p className="text-text-secondary">Track your campaign performance and business metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Total Revenue</p>
              <p className="text-3xl font-bold text-text-primary">${totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-1">+12% from last month</p>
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
              <p className="text-3xl font-bold text-text-primary">{totalOrders}</p>
              <p className="text-sm text-green-600 mt-1">+8% from last month</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Active Campaigns</p>
              <p className="text-3xl font-bold text-text-primary">{activeCampaigns}</p>
              <p className="text-sm text-blue-600 mt-1">{campaigns.length} total</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Avg Order Value</p>
              <p className="text-3xl font-bold text-text-primary">${avgOrderValue.toFixed(0)}</p>
              <p className="text-sm text-green-600 mt-1">+5% from last month</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue Chart */}
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Revenue Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Orders Chart */}
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Orders Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Campaign Types */}
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Campaign Types</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={campaignTypeData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
              >
                {campaignTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-4 mt-4">
            {campaignTypeData.map((entry) => (
              <div key={entry.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="text-sm text-text-secondary">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Campaigns */}
        <div className="lg:col-span-2 card">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Top Performing Campaigns</h3>
          <div className="space-y-4">
            {topCampaigns.map((campaign, index) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">#{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">{campaign.title}</h4>
                    <p className="text-sm text-text-secondary capitalize">{campaign.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-text-primary">${campaign.currentRevenue.toLocaleString()}</div>
                  <div className="text-sm text-text-secondary">{campaign.currentUnits} orders</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="card text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Eye className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-semibold text-text-primary mb-2">Page Views</h4>
          <p className="text-2xl font-bold text-text-primary">12,847</p>
          <p className="text-sm text-green-600 mt-1">+15% this month</p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-semibold text-text-primary mb-2">Conversion Rate</h4>
          <p className="text-2xl font-bold text-text-primary">23.4%</p>
          <p className="text-sm text-green-600 mt-1">+2.1% this month</p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-orange-600" />
          </div>
          <h4 className="font-semibold text-text-primary mb-2">Growth Rate</h4>
          <p className="text-2xl font-bold text-text-primary">18.2%</p>
          <p className="text-sm text-green-600 mt-1">+3.5% this month</p>
        </div>
      </div>
    </div>
  )
}