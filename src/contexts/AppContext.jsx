import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: 'merchant-1',
    shopifyDomain: 'test-store.myshopify.com',
    planType: 'starter',
    isAuthenticated: true
  },
  campaigns: [
    {
      id: 'camp-1',
      merchantId: 'merchant-1',
      shopifyProductId: 'prod-1',
      type: 'drop',
      title: 'Limited Edition Sneaker Drop',
      description: 'Exclusive colorway available for 48 hours only',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-02-03'),
      fundingGoal: 10000,
      maxUnits: 100,
      currentUnits: 47,
      currentRevenue: 4700,
      pricingTiers: [{ quantity: 1, price: 149.99 }],
      status: 'active',
      createdAt: new Date('2024-01-15')
    },
    {
      id: 'camp-2',
      merchantId: 'merchant-1',
      shopifyProductId: 'prod-2',
      type: 'preorder',
      title: 'Smart Fitness Watch Pre-Order',
      description: 'Reserve your next-gen fitness tracker before launch',
      startDate: new Date('2024-01-20'),
      endDate: new Date('2024-03-01'),
      fundingGoal: 50000,
      maxUnits: 500,
      currentUnits: 127,
      currentRevenue: 31750,
      pricingTiers: [{ quantity: 1, price: 249.99 }],
      status: 'active',
      createdAt: new Date('2024-01-10')
    }
  ],
  orders: [
    {
      id: 'order-1',
      campaignId: 'camp-1',
      customerId: 'cust-1',
      shopifyOrderId: 'shop-order-1',
      variant: 'Size 10',
      quantity: 1,
      price: 149.99,
      status: 'confirmed',
      createdAt: new Date('2024-02-01')
    }
  ],
  productIdeas: [
    {
      id: 'idea-1',
      merchantId: 'merchant-1',
      submittedByCustomerId: 'cust-1',
      ideaText: 'Wireless charging phone case with LED battery indicator',
      votes: 23,
      createdAt: new Date('2024-01-15')
    },
    {
      id: 'idea-2',
      merchantId: 'merchant-1',
      submittedByCustomerId: 'cust-2',
      ideaText: 'Eco-friendly bamboo laptop stand with adjustable height',
      votes: 18,
      createdAt: new Date('2024-01-20')
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'CREATE_CAMPAIGN':
      return {
        ...state,
        campaigns: [...state.campaigns, action.payload]
      }
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map(campaign =>
          campaign.id === action.payload.id ? { ...campaign, ...action.payload } : campaign
        )
      }
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      }
    case 'ADD_PRODUCT_IDEA':
      return {
        ...state,
        productIdeas: [...state.productIdeas, action.payload]
      }
    case 'VOTE_PRODUCT_IDEA':
      return {
        ...state,
        productIdeas: state.productIdeas.map(idea =>
          idea.id === action.payload.id ? { ...idea, votes: idea.votes + 1 } : idea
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