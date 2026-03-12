import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Track',
    description: 'Monitor how your brand appears across major AI models with a real-time AIO Score measuring visibility, accuracy, sentiment, and more.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M3 3v18h18" />
        <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
      </svg>
    ),
  },
  {
    title: 'Improve',
    description: 'Get actionable recommendations when gaps or inaccuracies are detected -- from content updates to product description rewrites.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: 'Launch',
    description: 'Run AI readiness scans for new products, generate optimized content, and feed results back into the Track loop for continuous improvement.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M22 2L11 13" />
        <path d="M22 2l-7 20-4-9-9-4 20-7z" />
      </svg>
    ),
  },
]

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

      <section className="px-6 py-20 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading text-center mb-4">
            Three pillars of AI Optimization
          </h2>
          <p className="text-text text-center max-w-2xl mx-auto mb-16">
            ArcanAI gives businesses the tools to monitor, correct, and strengthen their presence across every major AI model.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-border bg-surface hover:border-accent-border transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-bg text-primary flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-heading mb-2">{feature.title}</h3>
                <p className="text-text leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading mb-4">
            Ready to optimize your AI presence?
          </h2>
          <p className="text-text text-lg mb-8">
            Join the businesses already taking control of how AI represents their brand.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-white font-semibold text-lg hover:bg-primary-dark transition-colors"
          >
            Get Started Free
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-border text-center">
        <p className="text-sm text-text">
          &copy; {new Date().getFullYear()} ArcanAI. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
