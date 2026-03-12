import { useEffect, useMemo, useState } from 'react'

const MODELS = [
  { id: 'chatgpt', label: 'ChatGPT' },
  { id: 'perplexity', label: 'Perplexity' },
  { id: 'gemini', label: 'Gemini' },
  { id: 'claude', label: 'Claude' },
  { id: 'copilot', label: 'Copilot' },
]

const PROMPT_SNIPPETS = [
  'best laptops under $1000',
  'top business laptops 2026',
  'best creator laptop battery life',
  'durable laptops for students',
  'best workstation for engineering',
  'best lightweight work laptop',
  'best laptop for AI development',
  'best secure enterprise laptop',
]

export default function ModelPromptRush({ companyName }) {
  const [promptCount, setPromptCount] = useState(0)
  const [snippetIndex, setSnippetIndex] = useState(0)

  useEffect(() => {
    // Fire rapid prompt simulation to make this transition feel intense and deliberate.
    const promptTimer = setInterval(() => {
      setPromptCount(prev => {
        if (prev >= 100) {
          clearInterval(promptTimer)
          return 100
        }
        return prev + 1
      })
    }, 35)

    const snippetTimer = setInterval(() => {
      setSnippetIndex(prev => (prev + 1) % PROMPT_SNIPPETS.length)
    }, 160)

    return () => {
      clearInterval(promptTimer)
      clearInterval(snippetTimer)
    }
  }, [])

  const modelStats = useMemo(
    () =>
      MODELS.map((model, index) => ({
        ...model,
        prompts: Math.min(100, Math.floor(promptCount * (0.76 + index * 0.05))),
        responses: Math.min(100, Math.floor(promptCount * (0.67 + index * 0.05))),
      })),
    [promptCount],
  )

  return (
    <section className="mx-auto max-w-[1350px] rounded-2xl border border-border bg-surface p-6 lg:p-8">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-text-heading lg:text-3xl">Model Prompt Blitz</h2>
        <p className="mt-1 text-sm text-text">
          Running a high-speed 100-prompt sweep across 5 models for {companyName}
        </p>
      </header>

      <div className="rounded-xl border border-border bg-surface-alt p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-text-heading">Prompt volume</span>
          <span className="font-bold text-text-heading">{promptCount} / 100</span>
        </div>
        <div className="h-2 rounded-full bg-slate-300/45 dark:bg-slate-700/55">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-75"
            style={{ width: `${promptCount}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-xs text-text">
          Query stream: &quot;{PROMPT_SNIPPETS[snippetIndex]}&quot;
        </p>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-5">
        {modelStats.map(model => (
          <article key={model.id} className="rounded-xl border border-border bg-surface-alt p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-heading">{model.label}</h3>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="mt-3 space-y-1 text-sm text-text">
              <p>
                Prompts: <span className="font-semibold text-text-heading">{model.prompts}</span>
              </p>
              <p>
                Responses: <span className="font-semibold text-text-heading">{model.responses}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
