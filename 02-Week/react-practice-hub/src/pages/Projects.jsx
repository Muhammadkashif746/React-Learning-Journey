import { projects } from '../data/projects'

export default function Projects() {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-stone-500">Before React</p>
      <h1 className="mt-4 font-display text-6xl leading-none">Selected work</h1>
      <p className="mt-6 max-w-xl text-lg text-stone-600 dark:text-stone-300">
        Sites I built with HTML, CSS, Tailwind and JavaScript. Some of them are next in line to be rebuilt in React.
      </p>

      <ul className="mt-12 border-t border-stone-900 dark:border-stone-100">
        {projects.map((p) => (
          <li key={p.name} className="border-b border-stone-300 py-6 dark:border-white/10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl">{p.name}</h2>
              <span className="font-mono text-xs text-stone-500">{p.tech}</span>
            </div>
            <p className="mt-2 text-stone-600 dark:text-stone-300">{p.info}</p>
            <div className="mt-3 flex gap-5 text-sm font-semibold">
              {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="text-accent hover:underline">Live site</a>}
              {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="text-accent hover:underline">Code</a>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
