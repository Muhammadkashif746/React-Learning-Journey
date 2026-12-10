import { Link, NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context'

const links = [
  { to: '/', label: 'Index' },
  { to: '/quiz', label: 'Events' },
  { to: '/tasks', label: 'Lists & Forms' },
  { to: '/tasks-pro', label: 'Hooks' },
  { to: '/shop', label: 'Context' },
  { to: '/dashboard', label: 'Router' },
  { to: '/projects', label: 'Work' },
]

export default function Layout() {
  const { dark, toggleTheme, cart } = useApp()

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap border-b py-5 text-sm transition-colors ${
      isActive
        ? 'border-accent text-stone-900 dark:text-stone-100'
        : 'border-transparent text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
    }`

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-stone-900 dark:bg-[#11100e] dark:text-stone-100">
      <header className="border-b border-stone-300 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl items-center gap-8 px-5">
          <Link to="/" className="flex items-baseline gap-3 py-4">
            <span className="font-display text-2xl italic">Kashif</span>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-stone-500 sm:inline">
              React / Week 2
            </span>
          </Link>

          <nav className="flex flex-1 justify-end gap-6 overflow-x-auto">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-sm text-stone-500 dark:text-stone-400">
            <Link to="/shop" className="font-mono hover:text-stone-900 dark:hover:text-stone-100">
              Cart {cart.length}
            </Link>
            <button onClick={toggleTheme} className="hover:text-stone-900 dark:hover:text-stone-100">
              {dark ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14">
        <Outlet />
      </main>

      <footer className="border-t border-stone-300 dark:border-white/10">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-6 text-sm text-stone-500">
          <span>Kashif Munir,</span>
          <span className="flex gap-5">
            <a href="https://github.com/Muhammadkashif746" target="_blank" rel="noreferrer" className="hover:text-accent">GitHub</a>
            <a href="https://linkedin.com/in/muhammad-kashif-a04386354" target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
