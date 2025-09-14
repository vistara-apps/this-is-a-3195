import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Calendar, Package, TrendingUp, Clock, Users, ShoppingCart, Heart } from 'lucide-react'
import { formatDistanceToNow, differenceInDays } from 'date-fns'

export default function CustomerView() {
  const { campaignId } = useParams()
  const { state, dispatch } = useApp()
  const [quantity, setQuantity] = useState(1)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)

  const campaign = state.campaigns.find(c => c.campaignId === campaignId)

  if (!campaign) {
    return (
      <div className="card text-center py-12">
        <Package className="w-12 h-12 text-text-secondary mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-text-primary mb-2">Campaign Not Found</h2>
        <p className="text-text-secondary">This campaign may have ended or been removed.</p>
      </div>
    )
  }

  const progressPercentage = Math.min((campaign.orders / campaign.maxUnits) * 100, 100)
  const daysLeft = differenceInDays(campaign.endDate, new Date())
  const isActive = campaign.status === 'active' && daysLeft >= 0
  const currentPrice = campaign.pricingTiers[0]?.price || 0

  const handlePurchase = () => {
    const order = {
      orderId: `order_${Date.now()}`,
      campaignId: campaign.campaignId,
      customerId: 'customer_demo',
      shopifyOrderId: `shopify_${Date.now()}`,
      variant: 'Default',
      quantity: quantity,
      price: currentPrice,
      status: 'confirmed',
      createdAt: new Date()
    }

    dispatch({ type: 'ADD_ORDER', payload: order })
    setShowPurchaseModal(false)
    setQuantity(1)
    alert('Order placed successfully! You will receive a confirmation email shortly.')
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image Placeholder */}
          <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Package className="w-16 h-16 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary">Product Image</p>
            </div>
          </div>

          {/* Campaign Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  campaign.type === 'drop' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {campaign.type === 'drop' ? 'Limited Drop' : 'Pre-Order'}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {isActive ? 'Active' : 'Ended'}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-text-primary mb-4">
                {campaign.title}
              </h1>
              
              <p className="text-text-secondary text-lg leading-relaxed">
                {campaign.description}
              </p>
            </div>

            {/* Pricing */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-text-primary">
                  ${currentPrice}
                </span>
                {campaign.pricingTiers.length > 1 && (
                  <span className="text-sm text-text-secondary">
                    Early Bird Price
                  </span>
                )}
              </div>
              {campaign.pricingTiers.length > 1 && (
                <p className="text-sm text-text-secondary mt-1">
                  Regular price: ${campaign.pricingTiers[1]?.price}
                </p>
              )}
            </div>

            {/* Campaign Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text-primary">
                  Progress
                </span>
                <span className="text-sm text-text-secondary">
                  {campaign.orders}/{campaign.maxUnits} claimed
                </span>
              </div>
              
              <div className="bg-gray-200 rounded-full h-3 mb-2">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-500" 
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              
              <div className="flex items-center justify-between text-sm text-text-secondary">
                <span>{progressPercentage.toFixed(1)}% funded</span>
                {isActive && (
                  <span className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{daysLeft} days left</span>
                  </span>
                )}
              </div>
            </div>

            {/* Purchase Section */}
            {isActive && (
              <div className="border-t pt-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Quantity
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="input-field w-20"
                    >
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-text-primary mb-1">Total</p>
                    <p className="text-xl font-bold text-text-primary">
                      ${(currentPrice * quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setShowPurchaseModal(true)}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>
                      {campaign.type === 'preorder' ? 'Pre-Order Now' : 'Reserve Now'}
                    </span>
                  </button>
                  
                  <button className="btn-outline flex items-center justify-center space-x-2">
                    <Heart className="w-5 h-5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            )}

            {!isActive && (
              <div className="border-t pt-6">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <p className="text-text-primary font-medium">
                    This campaign has ended
                  </p>
                  <p className="text-sm text-text-secondary mt-1">
                    Thank you for your interest!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Campaign Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="card text-center">
          <Package className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Units Available</h3>
          <p className="text-2xl font-bold text-text-primary">{campaign.maxUnits - campaign.orders}</p>
          <p className="text-sm text-text-secondary">remaining</p>
        </div>
        
        <div className="card text-center">
          <Users className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Backers</h3>
          <p className="text-2xl font-bold text-text-primary">{campaign.orders}</p>
          <p className="text-sm text-text-secondary">supporters</p>
        </div>
        
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Funding</h3>
          <p className="text-2xl font-bold text-text-primary">
            ${campaign.revenue.toLocaleString()}
          </p>
          <p className="text-sm text-text-secondary">raised</p>
        </div>
      </div>

      {/* Campaign Timeline */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Campaign Timeline</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <div>
              <p className="font-medium text-text-primary">Campaign Started</p>
              <p className="text-sm text-text-secondary">
                {formatDistanceToNow(campaign.startDate, { addSuffix: true })}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`w-3 h-3 rounded-full ${
              isActive ? 'bg-gray-300' : 'bg-primary'
            }`}></div>
            <div>
              <p className="font-medium text-text-primary">Campaign Ends</p>
              <p className="text-sm text-text-secondary">
                {isActive 
                  ? `In ${daysLeft} days` 
                  : formatDistanceToNow(campaign.endDate, { addSuffix: true })
                }
              </p>
            </div>
          </div>
          
          {campaign.type === 'preorder' && (
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-medium text-text-primary">Estimated Delivery</p>
                <p className="text-sm text-text-secondary">March 2024</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Confirm Your Order
            </h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Product:</span>
                <span className="font-medium">{campaign.title}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span className="font-medium">{quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Price per unit:</span>
                <span className="font-medium">${currentPrice}</span>
              </div>
              <div className="flex justify-between border-t pt-3 font-semibold">
                <span>Total:</span>
                <span>${(currentPrice * quantity).toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={handlePurchase}
                className="flex-1 btn-primary"
              >
                Confirm Order
              </button>
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="flex-1 btn-outline"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}