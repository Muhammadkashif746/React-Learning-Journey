import { Link } from 'react-router-dom'

const topics = [
  { to: '/quiz', title: 'Events', project: 'Quiz app', note: 'Click handlers, conditional rendering' },
  { to: '/tasks', title: 'Lists & Forms', project: 'Task manager', note: 'Keys, controlled inputs, filters' },
  { to: '/tasks-pro', title: 'Hooks', project: 'Saved tasks', note: 'useEffect and a custom hook' },
  { to: '/shop', title: 'Context', project: 'Shop with cart', note: 'Shared state and dark mode' },
  { to: '/dashboard', title: 'Router', project: 'Protected dashboard', note: 'Dynamic routes, login, 404' },
]

export default function Home() {
  return (
    <div>
      <section className="max-w-3xl pb-16 pt-6">
        <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
          React, week two
        </p>
        <h1 className="mt-5 font-display text-6xl leading-[1.02] sm:text-8xl">
          Five small projects, <em className="text-accent">one week</em> of React.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">
          I'm Kashif, a frontend developer learning React in public. Every project
          below has a working demo, a note on how I built it, and the code.
        </p>
      </section>

      <section>
        <div className="flex items-baseline justify-between border-b border-stone-900 pb-3 dark:border-stone-100">
          <h2 className="font-display text-3xl">Index</h2>
          <span className="font-mono text-xs text-stone-500">05 projects</span>
        </div>

        <ul>
          {topics.map((t, i) => (
            <li key={t.to} className="border-b border-stone-300 dark:border-white/10">
              <Link to={t.to} className="group grid grid-cols-[3rem_1fr] items-baseline gap-2 py-6 sm:grid-cols-[4rem_1fr_1fr_2rem]">
                <span className="font-mono text-sm text-stone-400">0{i + 1}</span>
                <span className="font-display text-3xl group-hover:text-accent">{t.title}</span>
                <span className="col-start-2 text-stone-600 sm:col-start-auto dark:text-stone-400">
                  {t.project}. {t.note}.
                </span>
                <span className="hidden text-right text-stone-400 transition group-hover:transtone-x-1 group-hover:text-accent sm:block">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
