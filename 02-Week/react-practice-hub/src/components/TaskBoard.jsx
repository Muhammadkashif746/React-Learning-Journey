import { useState } from 'react'

// Used on Day 7 and Day 8. The only difference is where tasks are stored.
export default function TaskBoard({ tasks, setTasks }) {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  function addTask(e) {
    e.preventDefault()
    if (!text.trim()) return setError('Write a task before adding it.')
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
    setError('')
  }

  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id))

  const visible = tasks.filter((t) => filter === 'all' || (filter === 'done' ? t.done : !t.done))

  return (
    <div>
      <form onSubmit={addTask} className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="What needs doing?" className="flex-1 rounded border border-stone-300 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent dark:border-white/20" />
        <button className="rounded bg-accent dark:text-stone-900 px-4 py-2 hover:opacity-90 font-medium text-white">Add task</button>
      </form>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

      <div className="my-4 flex gap-2 text-sm">
        {['all', 'active', 'done'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded px-3 py-1 ${filter === f ? 'bg-stone-900 text-white dark:bg-accent dark:text-stone-900' : 'bg-stone-200 dark:bg-stone-700'}`}>
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-stone-500">No tasks here yet. Add one above.</p>
      ) : (
        <ul className="space-y-2">
          {visible.map((t) => (
            <li key={t.id} className="flex items-center gap-3 rounded border border-stone-300 p-3 dark:border-white/10">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span className={`flex-1 ${t.done ? 'text-stone-400 line-through' : ''}`}>{t.text}</span>
              <button onClick={() => remove(t.id)} className="text-sm text-red-500">Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
