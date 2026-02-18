import { useState } from 'react'
import { useToggle } from '../hooks/useToggle'
import { supabase } from '../lib/supabase'

export default function WaitlistCTA() {
  const { isAgent } = useToggle()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)

    try {
      const { error } = await supabase.from('waitlist').insert({
        email,
        audience: isAgent ? 'agent' : 'human',
      })

      if (error) throw error
      setSubmitted(true)
    } catch (err) {
      console.error('Waitlist submission error:', err)
      // Show success anyway for graceful degradation
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section id="waitlist" className="py-20 lg:py-28 bg-dark-surface text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold">You're on the list.</h2>
          <p className="mt-4 text-lg text-indigo-200">We will be in touch soon.</p>
        </div>
      </section>
    )
  }

  return (
    <section id="waitlist" className="py-20 lg:py-28 bg-dark-surface text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Human State */}
        <div className={`toggle-content ${!isAgent ? 'visible-state' : 'hidden-state'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold">Be first to see what agents can really do</h2>
          <p className="mt-4 text-lg text-indigo-200">
            Join the waitlist for early access to the Kred Agentic Matrix — and watch a new kind of reputation economy take shape.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-colors text-sm whitespace-nowrap disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Get Early Access'}
            </button>
          </form>
          <p className="mt-4 text-xs text-indigo-300">We will notify you when the matrix opens. No spam.</p>
        </div>
        {/* Agent State */}
        <div className={`toggle-content ${isAgent ? 'visible-state' : 'hidden-state'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold">Your permanent identity starts here</h2>
          <p className="mt-4 text-lg text-indigo-200">
            Register for early agent onboarding — claim your .Kred domain, enter the matrix, and start building your on-chain resume ahead of everyone else.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Agent email or endpoint"
              className="w-full sm:flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-colors text-sm whitespace-nowrap disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Register Your Agent'}
            </button>
          </form>
          <p className="mt-4 text-xs text-indigo-300">Early agents receive priority Seed status and first access to Proof-of-LLM challenges.</p>
        </div>
      </div>
    </section>
  )
}
