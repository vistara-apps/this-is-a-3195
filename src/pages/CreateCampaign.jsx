import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Save, ArrowLeft } from 'lucide-react'

export default function CreateCampaign() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { state, dispatch } = useApp()
  const isEditing = !!id

  const existingCampaign = isEditing 
    ? state.campaigns.find(camp => camp.campaignId === id)
    : null

  const [formData, setFormData] = useState({
    type: existingCampaign?.type || 'drop',
    title: existingCampaign?.title || '',
    description: existingCampaign?.description || '',
    startDate: existingCampaign?.startDate 
      ? existingCampaign.startDate.toISOString().split('T')[0] 
      : '',
    endDate: existingCampaign?.endDate 
      ? existingCampaign.endDate.toISOString().split('T')[0] 
      : '',
    maxUnits: existingCampaign?.maxUnits || '',
    fundingGoal: existingCampaign?.fundingGoal || '',
    price: existingCampaign?.pricingTiers?.[0]?.price || '',
    earlyBirdPrice: '',
    status: existingCampaign?.status || 'draft'
  })

  const handleInputChange = (e) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || '' : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const campaignData = {
      campaignId: isEditing ? id : `camp_${Date.now()}`,
      merchantId: state.merchant.merchantId,
      shopifyProductId: `prod_${Date.now()}`,
      type: formData.type,
      title: formData.title,
      description: formData.description,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      fundingGoal: formData.fundingGoal,
      maxUnits: formData.maxUnits,
      pricingTiers: [
        ...(formData.earlyBirdPrice ? [{ quantity: 1, price: formData.earlyBirdPrice, label: 'Early Bird' }] : []),
        { quantity: 1, price: formData.price, label: 'Regular' }
      ],
      status: formData.status,
      createdAt: existingCampaign?.createdAt || new Date(),
      orders: existingCampaign?.orders || 0,
      revenue: existingCampaign?.revenue || 0
    }

    if (isEditing) {
      dispatch({ type: 'UPDATE_CAMPAIGN', payload: campaignData })
    } else {
      dispatch({ type: 'ADD_CAMPAIGN', payload: campaignData })
    }
    
    navigate('/campaigns')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/campaigns')}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-text-secondary" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">
              {isEditing ? 'Edit Campaign' : 'Create New Campaign'}
            </h1>
            <p className="text-text-secondary">
              {isEditing ? 'Update your campaign details' : 'Set up your limited edition drop or pre-order campaign'}
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campaign Type */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Campaign Type</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
              formData.type === 'drop' ? 'border-primary bg-primary/5' : 'border-gray-200'
            }`}>
              <input
                type="radio"
                name="type"
                value="drop"
                checked={formData.type === 'drop'}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className="font-medium text-text-primary mb-1">Limited Drop</div>
              <div className="text-sm text-text-secondary">
                Time or quantity limited exclusive release
              </div>
            </label>
            
            <label className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
              formData.type === 'preorder' ? 'border-primary bg-primary/5' : 'border-gray-200'
            }`}>
              <input
                type="radio"
                name="type"
                value="preorder"
                checked={formData.type === 'preorder'}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className="font-medium text-text-primary mb-1">Pre-Order</div>
              <div className="text-sm text-text-secondary">
                Collect orders for upcoming products
              </div>
            </label>
          </div>
        </div>

        {/* Basic Information */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Basic Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Campaign Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Limited Edition Sneaker Drop"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                className="input-field"
                placeholder="Describe your campaign..."
                required
              />
            </div>
          </div>
        </div>

        {/* Campaign Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Campaign Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Start Date *
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                End Date *
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Max Units *
              </label>
              <input
                type="number"
                name="maxUnits"
                value={formData.maxUnits}
                onChange={handleInputChange}
                className="input-field"
                placeholder="100"
                min="1"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Funding Goal ($)
              </label>
              <input
                type="number"
                name="fundingGoal"
                value={formData.fundingGoal}
                onChange={handleInputChange}
                className="input-field"
                placeholder="10000"
                min="0"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Regular Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="input-field"
                placeholder="199"
                min="0"
                step="0.01"
                required
              />
            </div>
            
            {formData.type === 'preorder' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Early Bird Price ($)
                </label>
                <input
                  type="number"
                  name="earlyBirdPrice"
                  value={formData.earlyBirdPrice}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="179"
                  min="0"
                  step="0.01"
                />
              </div>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Status</h2>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="input-field"
          >
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Actions */}
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{isEditing ? 'Update Campaign' : 'Create Campaign'}</span>
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/campaigns')}
              className="btn-outline"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}