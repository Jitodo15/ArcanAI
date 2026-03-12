import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div>
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 md:py-44">
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-sm font-medium bg-accent-bg text-primary border border-accent-border">
          AI Optimization Platform
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-text-heading tracking-tight leading-tight max-w-4xl">
          Take control of your
          <span className="text-primary"> AI presence</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-text max-w-2xl leading-relaxed">
          AI assistants are answering shopping questions directly. ArcanAI monitors how your brand
          appears across major AI models, so you never lose a sale to bad data.
        </p>
        <Link
          to="/signup"
          className="mt-10 inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-colors"
        >
          Get Started
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
          </svg>
        </Link>
      </section>
    </div>
  )
}
