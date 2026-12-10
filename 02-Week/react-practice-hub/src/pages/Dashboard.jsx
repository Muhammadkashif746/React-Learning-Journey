import { useApp } from '../context'

export default function Dashboard() {
  const { user, logout, cart } = useApp()
  return (
    <div className="mx-auto max-w-3xl rounded border border-stone-300 bg-white p-8 dark:border-white/10 dark:bg-[#1a1815]">
      <h1 className="text-3xl font-bold">Welcome, {user}</h1>
      <p className="mt-2 text-stone-600 dark:text-stone-300">
        You can only see this page when logged in. Your cart has {cart.length} items.
      </p>
      <button onClick={logout} className="mt-4 rounded bg-stone-900 px-4 py-2 text-white dark:bg-accent dark:text-stone-900">Log out</button>
    </div>
  )
}
