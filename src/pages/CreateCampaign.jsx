import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { ArrowLeft, Calendar, DollarSign, Package, Users } from 'lucide-react'

export default function CreateCampaign() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    type: 'drop',
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    maxUnits: '',
    price: '',
    fundingGoal: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newCampaign = {
      id: `camp-${Date.now()}`,
      merchantId: 'merchant-1',
      shopifyProductId: `prod-${Date.now()}`,
      type: formData.type,
      title: formData.title,
      description: formData.description,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      fundingGoal: parseInt(formData.fundingGoal) || 0,
      maxUnits: parseInt(formData.maxUnits),
      currentUnits: 0,
      currentRevenue: 0,
      pricingTiers: [{ quantity: 1, price: parseFloat(formData.price) }],
      status: 'active',
      createdAt: new Date()
    }

    dispatch({ type: 'CREATE_CAMPAIGN', payload: newCampaign })
    navigate('/dashboard')
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-text-secondary" />
        </button>
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Create Campaign</h1>
          <p className="text-text-secondary">Launch your next product drop or pre-order</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= stepNumber 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  step > stepNumber ? 'bg-primary' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Campaign Type & Basic Info */}
        {step === 1 && (
          <div className="card">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Campaign Details</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-3">Campaign Type</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div 
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.type === 'drop' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'drop' }))}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">Limited Drop</h3>
                        <p className="text-sm text-text-secondary">Time or quantity limited release</p>
                      </div>
                    </div>
                  </div>
                  <div 
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.type === 'preorder' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, type: 'preorder' }))}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary">Pre-Order</h3>
                        <p className="text-sm text-text-secondary">Collect orders before launch</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-primary mb-2">Campaign Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Limited Edition Sneaker Drop"
                  className="input-default"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-primary mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your product and campaign..."
                  rows={4}
                  className="input-default resize-none"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button 
                type="button" 
                onClick={nextStep}
                className="btn-primary"
                disabled={!formData.title || !formData.description}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Timing & Limits */}
        {step === 2 && (
          <div className="card">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Campaign Settings</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">Start Date</label>
                  <input
                    type="datetime-local"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="input-default"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">End Date</label>
                  <input
                    type="datetime-local"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="input-default"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-primary mb-2">Maximum Units</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    name="maxUnits"
                    value={formData.maxUnits}
                    onChange={handleInputChange}
                    placeholder="e.g., 100"
                    className="input-default pl-12"
                    required
                    min="1"
                  />
                </div>
              </div>

              {formData.type === 'preorder' && (
                <div>
                  <label className="block text-sm font-semibold text-text-primary mb-2">Funding Goal (Optional)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      name="fundingGoal"
                      value={formData.fundingGoal}
                      onChange={handleInputChange}
                      placeholder="e.g., 10000"
                      className="input-default pl-12"
                      min="0"
                    />
                  </div>
                  <p className="text-sm text-text-secondary mt-1">Set a funding goal to validate demand</p>
                </div>
              )}
            </div>

            <div className="flex justify-between mt-6">
              <button type="button" onClick={prevStep} className="btn-secondary">
                Back
              </button>
              <button 
                type="button" 
                onClick={nextStep}
                className="btn-primary"
                disabled={!formData.startDate || !formData.endDate || !formData.maxUnits}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Pricing */}
        {step === 3 && (
          <div className="card">
            <h2 className="text-2xl font-semibold text-text-primary mb-6">Pricing</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-text-primary mb-2">Price per Unit</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g., 149.99"
                    className="input-default pl-12"
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              {/* Campaign Preview */}
              <div className="bg-background rounded-lg p-6 border-2 border-gray-200">
                <h3 className="font-semibold text-text-primary mb-4">Campaign Preview</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Type:</span>
                    <span className="font-semibold text-text-primary capitalize">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Title:</span>
                    <span className="font-semibold text-text-primary">{formData.title || 'Untitled'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Max Units:</span>
                    <span className="font-semibold text-text-primary">{formData.maxUnits || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Price:</span>
                    <span className="font-semibold text-text-primary">${formData.price || '0.00'}</span>
                  </div>
                  {formData.fundingGoal && (
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Funding Goal:</span>
                      <span className="font-semibold text-text-primary">${formData.fundingGoal}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button type="button" onClick={prevStep} className="btn-secondary">
                Back
              </button>
              <button 
                type="submit"
                className="btn-primary"
                disabled={!formData.price}
              >
                Create Campaign
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}