import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { user, setOnboardingData } = useAuth()
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [companyName, setCompanyName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setOnboardingData(companyName, websiteUrl)
    navigate('/analysis')
  }

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-bg text-primary text-sm font-bold">
              2
            </div>
            <div className="flex-1 h-1 rounded-full bg-border overflow-hidden">
              <div className="h-full w-1/2 bg-primary rounded-full" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-text-heading">
            Tell us about your business
          </h1>
          {user?.email && (
            <p className="mt-2 text-text">
              Welcome, <span className="text-text-heading font-medium">{user.email}</span>
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-text-heading mb-1.5">
              Company name
            </label>
            <input
              id="companyName"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Inc."
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text-heading placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
            />
          </div>

          <div>
            <label htmlFor="websiteUrl" className="block text-sm font-medium text-text-heading mb-1.5">
              Website URL
            </label>
            <input
              id="websiteUrl"
              type="url"
              required
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://yourcompany.com"
              className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text-heading placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
          >
            Start Analysis
          </button>
        </form>
      </div>
    </div>
  )
}
