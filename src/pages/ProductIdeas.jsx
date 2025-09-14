import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Lightbulb, Plus, ThumbsUp, TrendingUp, Users, MessageSquare } from 'lucide-react'
import { format } from 'date-fns'

export default function ProductIdeas() {
  const { state, dispatch } = useApp()
  const { productIdeas } = state
  const [showSubmitForm, setShowSubmitForm] = useState(false)
  const [newIdea, setNewIdea] = useState('')

  const handleSubmitIdea = (e) => {
    e.preventDefault()
    if (!newIdea.trim()) return

    const idea = {
      id: `idea-${Date.now()}`,
      merchantId: 'merchant-1',
      submittedByCustomerId: 'customer-current',
      ideaText: newIdea,
      votes: 0,
      createdAt: new Date()
    }

    dispatch({ type: 'ADD_PRODUCT_IDEA', payload: idea })
    setNewIdea('')
    setShowSubmitForm(false)
  }

  const handleVote = (ideaId) => {
    dispatch({ type: 'VOTE_PRODUCT_IDEA', payload: { id: ideaId } })
  }

  const sortedIdeas = [...productIdeas].sort((a, b) => b.votes - a.votes)

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">Product Ideas</h1>
          <p className="text-text-secondary">Community-driven product development</p>
        </div>
        <button 
          onClick={() => setShowSubmitForm(true)}
          className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Idea</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Total Ideas</p>
              <p className="text-2xl font-bold text-text-primary">{productIdeas.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Total Votes</p>
              <p className="text-2xl font-bold text-text-primary">
                {productIdeas.reduce((sum, idea) => sum + idea.votes, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <ThumbsUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm mb-1">Top Idea</p>
              <p className="text-2xl font-bold text-text-primary">
                {sortedIdeas.length > 0 ? sortedIdeas[0].votes : 0} votes
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Submit Form Modal */}
      {showSubmitForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Submit Product Idea</h3>
            <form onSubmit={handleSubmitIdea}>
              <textarea
                value={newIdea}
                onChange={(e) => setNewIdea(e.target.value)}
                placeholder="Describe your product idea..."
                rows={4}
                className="input-default resize-none mb-4"
                required
              />
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setShowSubmitForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit Idea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ideas List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">Community Ideas</h2>
          <select className="input-default text-sm py-2 w-auto">
            <option>Most Voted</option>
            <option>Newest</option>
            <option>Oldest</option>
          </select>
        </div>

        <div className="space-y-6">
          {sortedIdeas.map((idea, index) => (
            <div key={idea.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="flex flex-col items-center space-y-2">
                  <button 
                    onClick={() => handleVote(idea.id)}
                    className="p-2 border border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group"
                  >
                    <ThumbsUp className="w-5 h-5 text-gray-400 group-hover:text-primary" />
                  </button>
                  <span className="font-semibold text-text-primary">{idea.votes}</span>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm font-semibold text-primary">#{index + 1}</span>
                    <span className="text-sm text-text-secondary">
                      Submitted {format(idea.createdAt, 'MMM d, yyyy')}
                    </span>
                  </div>
                  <p className="text-text-primary leading-relaxed mb-4">{idea.ideaText}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{idea.votes} votes</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>0 comments</span>
                      </div>
                    </div>
                    
                    {index === 0 && idea.votes > 0 && (
                      <button className="btn-outline text-sm px-4 py-2">
                        Create Campaign
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {productIdeas.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No ideas yet</h3>
            <p className="text-text-secondary mb-4">Be the first to submit a product idea to the community.</p>
            <button 
              onClick={() => setShowSubmitForm(true)}
              className="btn-primary"
            >
              Submit First Idea
            </button>
          </div>
        )}
      </div>

      {/* Guidelines */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Submission Guidelines</h3>
          <ul className="space-y-2 text-text-secondary">
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1">•</span>
              <span>Be specific and descriptive about your product idea</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1">•</span>
              <span>Explain the problem your product would solve</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1">•</span>
              <span>Keep ideas realistic and feasible to manufacture</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1">•</span>
              <span>One idea per submission for better voting clarity</span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">How It Works</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">1</div>
              <span className="text-text-secondary">Community submits product ideas</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">2</div>
              <span className="text-text-secondary">Members vote on their favorites</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">3</div>
              <span className="text-text-secondary">Top ideas get developed into campaigns</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-semibold">4</div>
              <span className="text-text-secondary">Contributors get early access to launches</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}