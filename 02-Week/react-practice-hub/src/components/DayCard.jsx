import { useState } from 'react'

// Shared layout for every project page: intro, demo, how I built it, code, challenge.
export default function DayCard({ day, title, learned, steps = [], code, challenge, children }) {
  const [showCode, setShowCode] = useState(false)
  const [copied, setCopied] = useState(false)

  async function copyCode() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <article className="mx-auto max-w-3xl space-y-12">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
          Week 2 / Day {day}
        </p>
        <h1 className="mt-4 font-display text-6xl leading-none">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">{learned}</p>
      </header>

      <section className="rounded border border-stone-300 bg-white p-6 dark:border-white/10 dark:bg-[#1a1815]">
        {children}
      </section>

      {steps.length > 0 && (
        <section>
          <h2 className="border-b border-stone-900 pb-3 font-display text-3xl dark:border-stone-100">How I built it</h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] border-b border-stone-300 py-4 dark:border-white/10">
                <span className="font-mono text-sm text-stone-400">0{i + 1}</span>
                <span className="text-stone-700 dark:text-stone-300">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section>
        <button
          onClick={() => setShowCode((s) => !s)}
          className="border-b border-stone-900 pb-0.5 text-sm font-semibold hover:text-accent dark:border-stone-100"
        >
          {showCode ? 'Hide the code' : 'Read the code'}
        </button>

        {showCode && (
          <div className="mt-5 rounded bg-[#0d0c0b]">
            <div className="flex justify-end border-b border-white/10 px-4 py-2">
              <button onClick={copyCode} className="font-mono text-xs text-stone-400 hover:text-white">
                {copied ? 'copied' : 'copy'}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-stone-200">
              <code>{code}</code>
            </pre>
          </div>
        )}
      </section>

      {challenge && (
        <aside className="border-l-2 border-accent pl-5">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-500">Your turn</p>
          <p className="mt-1 text-lg">{challenge}</p>
        </aside>
      )}
    </article>
  )
}
