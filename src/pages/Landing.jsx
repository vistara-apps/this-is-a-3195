import React from 'react'
import { Link } from 'react-router-dom'
import { Package, Zap, Users, BarChart3, Clock, Shield, ArrowRight, CheckCircle } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-5xl lg:text-6xl font-bold text-text-primary mb-6">
                Launch limited edition{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  product drops
                </span>{' '}
                effortlessly
              </h1>
              <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                DropForge empowers Shopify merchants to create and manage limited edition product drops 
                and pre-order campaigns, validating demand and driving sales.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard" className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a href="#features" className="btn-outline text-lg px-8 py-4 flex items-center justify-center space-x-2">
                  <span>Learn More</span>
                </a>
              </div>
            </div>
            <div className="animate-slide-up lg:justify-self-end">
              <div className="relative">
                <div className="bg-surface rounded-2xl shadow-modal p-8 max-w-md">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">Limited Sneaker Drop</h3>
                      <p className="text-sm text-text-secondary">48 hours remaining</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-text-secondary">Progress</span>
                      <span className="text-primary font-semibold">47/100 sold</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '47%' }}></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-text-primary">$4,700</span>
                    <button className="btn-primary">Reserve Now</button>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-accent text-white px-4 py-2 rounded-lg shadow-lg">
                  <span className="text-sm font-semibold">Live Campaign</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">Everything you need to launch successful drops</h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              From timed campaigns to pre-orders, DropForge gives you all the tools to validate demand and drive sales.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Customizable Drop Campaigns</h3>
              <p className="text-text-secondary">
                Create timed or quantity-limited campaigns for exclusive product releases with advanced pricing tiers.
              </p>
            </div>
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Pre-Order Campaigns</h3>
              <p className="text-text-secondary">
                Collect pre-orders for upcoming products, validate demand and secure funding before production.
              </p>
            </div>
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">VIP Early Access</h3>
              <p className="text-text-secondary">
                Reward loyal customers with exclusive early access periods and build stronger community engagement.
              </p>
            </div>
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Campaign Analytics</h3>
              <p className="text-text-secondary">
                Track key metrics like GMV, reservations, orders, and conversion rates with detailed dashboards.
              </p>
            </div>
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Shopify Integration</h3>
              <p className="text-text-secondary">
                Seamless integration with your existing Shopify store, products, and customer data.
              </p>
            </div>
            <div className="card hover:shadow-modal transition-shadow duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">Product Idea Voting</h3>
              <p className="text-text-secondary">
                Let customers submit and vote on new product ideas to guide your development roadmap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-text-secondary">Choose the plan that fits your business size</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-2">Free</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-text-primary">$0</span>
                <span className="text-text-secondary">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">1 campaign</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Basic analytics</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Email support</span>
                </li>
              </ul>
              <button className="btn-outline w-full">Get Started</button>
            </div>
            <div className="card-elevated border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Starter</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-text-primary">$29</span>
                <span className="text-text-secondary">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">5 campaigns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Advanced analytics</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Priority support</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Product idea voting</span>
                </li>
              </ul>
              <button className="btn-primary w-full">Start Free Trial</button>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-text-primary mb-2">Growth</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-text-primary">$59</span>
                <span className="text-text-secondary">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Unlimited campaigns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Advanced analytics</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">Priority support</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">API access</span>
                </li>
              </ul>
              <button className="btn-outline w-full">Get Started</button>
            </div>
          </div>
          <p className="text-center text-text-secondary mt-8">
            All plans include 1% platform fee on pre-orders and drop sales
          </p>
        </div>
      </section>

      {/* Integration Section */}
      <section id="integration" className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-bold text-text-primary mb-8">Seamless Shopify Integration</h2>
          <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
            DropForge integrates directly with your Shopify store, leveraging your existing products, 
            customers, and checkout flow for a seamless experience.
          </p>
          <div className="bg-background rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <span className="text-sm font-semibold text-text-primary">DropForge</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300"></div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <svg className="w-8 h-8 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.09 18.405c-.595.047-1.19-.188-1.57-.622-.38-.434-.476-1.07-.238-1.642l.024-.048c.048-.095.095-.238.095-.428V12.57l-.048-.048c-.238-.238-.381-.619-.381-1.023 0-.405.143-.785.381-1.023.238-.238.619-.381 1.023-.381s.785.143 1.023.381c.238.238.381.619.381 1.023 0 .405-.143.785-.381 1.023l-.048.048v3.095c0 .19.047.333.095.428l.024.048c.238.571.143 1.208-.238 1.642-.38.434-.975.669-1.57.622h.048zm.238-8.024c-.571 0-1.023-.452-1.023-1.023S11.618 8.333 12.19 8.333s1.023.452 1.023 1.023-.452 1.07-1.023 1.07h-.048z"/>
                  </svg>
                </div>
                <span className="text-sm font-semibold text-text-primary">Shopify</span>
              </div>
            </div>
            <Link to="/dashboard" className="btn-primary inline-flex items-center space-x-2">
              <span>Connect Your Store</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to launch your first drop?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of merchants already using DropForge to validate demand and drive sales.
          </p>
          <Link to="/dashboard" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2">
            <span>Start Your Free Trial</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}