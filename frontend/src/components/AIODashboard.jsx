import { useEffect, useState } from 'react'
import AIOScoreGauge from './AIOScoreGauge'
import HealthBar from './HealthBar'

const HEALTH_METRICS = [
  { label: 'Visibility', score: 28 },
  { label: 'Accuracy', score: 67 },
  { label: 'Sentiment', score: 74 },
  { label: 'Freshness', score: 41 },
  { label: 'Coverage', score: 40 },
]

const TOP_ISSUES = [
  {
    title: 'ChatGPT shows wrong pricing for 3 products',
    severity: 'High',
    tone: 'border-red-300 bg-red-50 dark:bg-red-950/25 dark:border-red-800',
  },
  {
    title: 'Not mentioned on Perplexity or Copilot',
    severity: 'High',
    tone: 'border-red-300 bg-red-50 dark:bg-red-950/25 dark:border-red-800',
  },
  {
    title: '12 product pages missing structured data markup',
    severity: 'Medium',
    tone: 'border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800',
  },
  {
    title: "Feature list outdated on Claude's knowledge base",
    severity: 'Medium',
    tone: 'border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800',
  },
]

const RECOMMENDATIONS = [
  {
    title: 'Add Schema.org Product markup to 12 pages',
    priority: 'P1',
    detail: 'Improves machine readability and raises AI citation confidence quickly.',
  },
  {
    title: 'Update pricing across third-party retailer listings',
    priority: 'P1',
    detail: 'Reduces cross-platform drift that leads to wrong-price references.',
  },
  {
    title: 'Create FAQ pages targeting AI shopping queries',
    priority: 'P2',
    detail: 'Targets intent-driven prompts that assistants frequently summarize.',
  },
  {
    title: 'Set up MCP server for real-time product data access',
    priority: 'P2',
    detail: 'Gives agents fresh product truth to reduce hallucinations and staleness.',
  },
]

export default function AIODashboard({ companyName, websiteUrl }) {
  const [visibleBars, setVisibleBars] = useState(0)

  useEffect(() => {
    const ids = HEALTH_METRICS.map((_, index) =>
      setTimeout(() => setVisibleBars(prev => Math.max(prev, index + 1)), 400 * (index + 1)),
    )
    return () => ids.forEach(clearTimeout)
  }, [])

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface p-5 lg:p-7">
        <h1 className="text-2xl font-bold text-text-heading lg:text-3xl">Analysis Dashboard</h1>
        <p className="mt-1 text-sm text-text">
          Results for <span className="font-semibold text-text-heading">{companyName}</span> ({websiteUrl})
        </p>
      </div>

      <AIOScoreGauge score={34} />

      <div className="rounded-2xl border border-border bg-surface p-5 lg:p-7">
        <h2 className="mb-4 text-xl font-semibold text-text-heading">Health Metrics</h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {HEALTH_METRICS.map((metric, index) => (
            <HealthBar
              key={metric.label}
              label={metric.label}
              score={metric.score}
              isVisible={visibleBars > index}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5 lg:p-6">
          <h2 className="mb-4 text-xl font-semibold text-text-heading">Top Issues</h2>
          <div className="grid gap-3">
            {TOP_ISSUES.map(issue => (
              <article key={issue.title} className={`rounded-xl border p-4 ${issue.tone}`}>
                <div className="text-xs font-semibold uppercase tracking-wide text-text">{issue.severity}</div>
                <div className="mt-1 font-medium text-text-heading">{issue.title}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5 lg:p-6">
          <h2 className="mb-4 text-xl font-semibold text-text-heading">Recommendations</h2>
          <div className="grid gap-3">
            {RECOMMENDATIONS.map(rec => (
              <article key={rec.title} className="rounded-xl border border-border bg-surface-alt p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-primary">{rec.priority}</div>
                <div className="mt-1 font-medium text-text-heading">{rec.title}</div>
                <p className="mt-1 text-sm text-text">{rec.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-border bg-surface p-5 lg:p-6">
        <h2 className="mb-4 text-xl font-semibold text-text-heading">Platform Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-text">
                <th className="py-2 pr-6 font-medium">Platform</th>
                <th className="py-2 pr-6 font-medium">Mentioned</th>
                <th className="py-2 pr-6 font-medium">Accurate</th>
              </tr>
            </thead>
            <tbody className="text-text-heading">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-6">ChatGPT</td>
                <td className="py-2 pr-6">✅</td>
                <td className="py-2 pr-6">❌</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-6">Perplexity</td>
                <td className="py-2 pr-6">❌</td>
                <td className="py-2 pr-6">—</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-6">Gemini</td>
                <td className="py-2 pr-6">✅</td>
                <td className="py-2 pr-6">✅</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-6">Claude</td>
                <td className="py-2 pr-6">✅</td>
                <td className="py-2 pr-6">⚠️</td>
              </tr>
              <tr>
                <td className="py-2 pr-6">Copilot</td>
                <td className="py-2 pr-6">❌</td>
                <td className="py-2 pr-6">—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
