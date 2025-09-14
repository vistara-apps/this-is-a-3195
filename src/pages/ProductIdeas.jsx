import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Lightbulb, Plus, ThumbsUp, Users, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export default function ProductIdeas() {
  const { state, dispatch } = useApp()
  const { productIdeas } = state
  const [showForm, setShowForm] = useState(false)
  const [newIdea, setNewIdea] = useState('')
  const [sortBy, setSortBy] = useState('votes')

  const sortedIdeas = [...productIdeas].sort((a, b) => {
    if (sortBy === 'votes') return b.votes - a.votes
    if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
    if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
    return 0
  })

  const handleSubmitIdea = (e) => {
    e.preventDefault()
    if (!newIdea.trim()) return

    const idea = {
      ideaId: `idea_${Date.now()}`,
      merchantId: state.merchant.merchantId,
      submittedByCustomerId: 'customer_demo',
      ideaText: newIdea.trim(),
      votes: 0,
      createdAt: new Date()
    }

    dispatch({ type: 'ADD_PRODUCT_IDEA', payload: idea })
    setNewIdea('')
    setShowForm(false)
  }

  const handleVote = (ideaId) => {
    dispatch({ type: 'VOTE_IDEA', payload: ideaId })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Product Ideas</h1>
            <p className="text-text-secondary">
              Community-driven product development and feedback
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Idea</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add Idea Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Submit a Product Idea</h2>
          <form onSubmit={handleSubmitIdea} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Your Idea
              </label>
              <textarea
                value={newIdea}
                onChange={(e) => setNewIdea(e.target.value)}
                className="input-field"
                rows="3"
                placeholder="Describe your product idea..."
                required
              />
            </div>
            <div className="flex items-center space-x-3">
              <button type="submit" className="btn-primary">
                Submit Idea
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-text-primary">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-auto"
            >
              <option value="votes">Most Votes</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          
          <div className="mt-4 sm:mt-0 text-sm text-text-secondary">
            {productIdeas.length} ideas submitted
          </div>
        </div>
      </div>

      {/* Ideas List */}
      <div className="space-y-4">
        {sortedIdeas.map((idea, index) => (
          <div key={idea.ideaId} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start space-x-4">
              {/* Vote Button */}
              <div className="flex flex-col items-center space-y-1">
                <button
                  onClick={() => handleVote(idea.ideaId)}
                  className="p-2 border border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <ThumbsUp className="w-5 h-5 text-text-secondary" />
                </button>
                <span className="text-sm font-semibold text-text-primary">{idea.votes}</span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-text-primary font-medium leading-relaxed">
                    {idea.ideaText}
                  </p>
                  
                  {index < 3 && (
                    <span className={`ml-4 px-2 py-1 text-xs font-medium rounded-full ${
                      index === 0 ? 'bg-yellow-100 text-yellow-800' :
                      index === 1 ? 'bg-gray-100 text-gray-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      #{index + 1}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{idea.votes} votes</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDistanceToNow(idea.createdAt, { addSuffix: true })}</span>
                  </div>
                  
                  <span>by Customer #{idea.submittedByCustomerId.split('_')[1]}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {productIdeas.length === 0 && (
        <div className="card text-center py-12">
          <Lightbulb className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No product ideas yet
          </h3>
          <p className="text-text-secondary mb-6">
            Be the first to submit a product idea for the community to vote on
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            Submit First Idea
          </button>
        </div>
      )}
    </div>
  )
}