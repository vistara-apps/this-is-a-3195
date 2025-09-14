import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  merchant: {
    merchantId: 'merchant_1',
    shopifyDomain: 'demo-store.myshopify.com',
    planType: 'Growth',
    createdAt: new Date('2024-01-01')
  },
  campaigns: [
    {
      campaignId: 'camp_1',
      merchantId: 'merchant_1',
      shopifyProductId: 'prod_1',
      type: 'drop',
      title: 'Limited Edition Sneaker Drop',
      description: 'Exclusive colorway available for 48 hours only. Only 100 pairs available.',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-01-17'),
      fundingGoal: 10000,
      maxUnits: 100,
      pricingTiers: [{ quantity: 1, price: 150 }],
      status: 'active',
      createdAt: new Date('2024-01-10'),
      orders: 67,
      revenue: 10050
    },
    {
      campaignId: 'camp_2',
      merchantId: 'merchant_1',
      shopifyProductId: 'prod_2',
      type: 'preorder',
      title: 'Premium Headphones Pre-Order',
      description: 'Get early access to our next-gen wireless headphones. Ships in March 2024.',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-02-28'),
      fundingGoal: 25000,
      maxUnits: 200,
      pricingTiers: [
        { quantity: 1, price: 199, label: 'Early Bird' },
        { quantity: 50, price: 219, label: 'Regular' }
      ],
      status: 'active',
      createdAt: new Date('2024-01-01'),
      orders: 89,
      revenue: 17811
    }
  ],
  orders: [
    {
      orderId: 'order_1',
      campaignId: 'camp_1',
      customerId: 'cust_1',
      shopifyOrderId: 'shopify_order_1',
      variant: 'Size 9',
      quantity: 1,
      price: 150,
      status: 'confirmed',
      createdAt: new Date('2024-01-15')
    }
  ],
  productIdeas: [
    {
      ideaId: 'idea_1',
      merchantId: 'merchant_1',
      submittedByCustomerId: 'cust_1',
      ideaText: 'Eco-friendly packaging for all products',
      votes: 23,
      createdAt: new Date('2024-01-10')
    },
    {
      ideaId: 'idea_2',
      merchantId: 'merchant_1',
      submittedByCustomerId: 'cust_2',
      ideaText: 'Customizable color options for sneakers',
      votes: 18,
      createdAt: new Date('2024-01-12')
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_CAMPAIGN':
      return {
        ...state,
        campaigns: [...state.campaigns, action.payload]
      }
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map(camp => 
          camp.campaignId === action.payload.campaignId ? action.payload : camp
        )
      }
    case 'DELETE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.filter(camp => camp.campaignId !== action.payload)
      }
    case 'ADD_PRODUCT_IDEA':
      return {
        ...state,
        productIdeas: [...state.productIdeas, action.payload]
      }
    case 'VOTE_IDEA':
      return {
        ...state,
        productIdeas: state.productIdeas.map(idea =>
          idea.ideaId === action.payload ? { ...idea, votes: idea.votes + 1 } : idea
        )
      }
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload],
        campaigns: state.campaigns.map(camp =>
          camp.campaignId === action.payload.campaignId
            ? { 
                ...camp, 
                orders: camp.orders + action.payload.quantity,
                revenue: camp.revenue + (action.payload.price * action.payload.quantity)
              }
            : camp
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}