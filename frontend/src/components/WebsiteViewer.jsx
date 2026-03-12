import { useState } from 'react'

const REGION_ANNOTATIONS = [
  {
    id: 'schema-good',
    style: { left: '8%', top: '17%', width: '34%', height: '18%' },
    borderClass: 'border-emerald-400',
    labelClass: 'bg-emerald-500/95',
    label: '✅ Schema markup found',
  },
  {
    id: 'schema-missing',
    style: { left: '52%', top: '38%', width: '35%', height: '20%' },
    borderClass: 'border-red-400',
    labelClass: 'bg-red-500/95',
    label: '❌ No structured pricing',
  },
  {
    id: 'outdated-info',
    style: { left: '16%', top: '64%', width: '31%', height: '16%' },
    borderClass: 'border-amber-300',
    labelClass: 'bg-amber-300/95 text-slate-900',
    label: '⚠️ Outdated info',
  },
]

const COVERAGE_ITEMS = ['GPT ✅', 'Perplexity ❌', 'Gemini ✅', 'Claude ⚠️', 'Copilot ❌']
const SCREENSHOT_SRC = '/screenshots/Screenshot 2026-03-12 at 1.50.54 PM.png'

function RegionOverlay({ annotation, isActive }) {
  return (
    <div
      style={annotation.style}
      className={`absolute rounded-lg border-2 ${annotation.borderClass} transition-all duration-500 ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <div
        className={`absolute -top-9 left-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-sm ${annotation.labelClass}`}
      >
        {annotation.label}
      </div>
    </div>
  )
}

export default function WebsiteViewer({ websiteUrl, companyName, scanStarted, activeAnnotations }) {
  const [useFallbackStage, setUseFallbackStage] = useState(false)
  const isActive = id => activeAnnotations.includes(id)

  return (
    <section className="rounded-2xl border border-border bg-surface p-4 lg:p-5">
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-text-heading">Live Website Analysis</h2>
        <p className="text-sm text-text">Inspecting storefront signals for {companyName}</p>
      </header>

      <div className="rounded-xl border border-border bg-surface-alt p-3">
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <div className="ml-2 flex-1 rounded-md border border-border bg-bg px-3 py-1.5 text-sm text-text">
            {websiteUrl}
          </div>
        </div>

        <div className="relative h-[64vh] min-h-[480px] overflow-y-auto rounded-lg border border-border bg-slate-200/70">
          <div className="relative mx-auto w-full max-w-[1200px]">
            {!useFallbackStage ? (
              <img
                src={SCREENSHOT_SRC}
                alt="Website screenshot under analysis"
                className="block w-full h-auto"
                onError={() => setUseFallbackStage(true)}
              />
            ) : (
              <div className="relative h-[1200px] w-full bg-gradient-to-b from-slate-300 to-slate-400 p-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_55%)]" />
                <div className="relative z-10 grid grid-cols-3 gap-4">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <div key={index} className="h-36 rounded-lg bg-white/70 shadow-sm" />
                  ))}
                </div>
                <div className="relative z-10 mt-8 text-center text-2xl font-bold tracking-wide text-slate-700">
                  dell.com
                </div>
                <div className="relative z-10 mt-2 text-center text-sm text-slate-700/80">
                  Placeholder screenshot surface for annotation choreography
                </div>
              </div>
            )}

            {/* The scan line intentionally animates once at scan start to signal kickoff. */}
            <div
              className={`pointer-events-none absolute left-0 right-0 h-1 bg-primary/90 shadow-[0_0_22px_rgba(170,59,255,0.95)] ${
                scanStarted ? 'animate-[scanline_3s_ease-out_1_forwards]' : 'opacity-0'
              }`}
            />

            {REGION_ANNOTATIONS.map(annotation => (
              <RegionOverlay key={annotation.id} annotation={annotation} isActive={isActive(annotation.id)} />
            ))}

            <div
              className={`absolute left-[56%] top-[58%] rounded-xl border border-red-400/80 bg-slate-950/90 p-4 text-sm text-white shadow-xl ring-1 ring-red-400/40 transition-all duration-500 ${
                isActive('pricing-mismatch') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              <div className="text-xs uppercase tracking-wide text-red-300">Pricing mismatch</div>
              <div className="mt-1 font-semibold">
                Site says <span className="text-white">$599</span> | ChatGPT says{' '}
                <span className="text-red-300">$549</span>
              </div>
            </div>

            <div
              className={`absolute left-[60%] top-[32%] flex flex-wrap gap-2 transition-all duration-500 ${
                isActive('coverage-indicators') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {COVERAGE_ITEMS.map(item => (
                <span
                  key={item}
                  className="rounded-md border border-white/25 bg-slate-900/85 px-2 py-1 text-xs font-semibold text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
