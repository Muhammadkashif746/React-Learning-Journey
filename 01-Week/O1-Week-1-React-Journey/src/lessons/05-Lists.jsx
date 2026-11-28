import { useState } from 'react'

// CONCEPT: Use map() for lists and && or ?: for conditions.
// Each item needs a stable, unique key. Never mutate state arrays:
// create a new one with filter(), map() or [...spread].
const START = [
  { id: 1, text: 'Learn JSX' },
  { id: 2, text: 'Learn props' },
  { id: 3, text: 'Learn state' },
]

export default function Lists() {
  const [tasks, setTasks] = useState(START)  // the list lives in state
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id))  // filter() makes a new array

  if (tasks.length === 0) {
    return <button onClick={() => setTasks(START)}>All done! Restore</button>
  }

  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          {t.text} <button onClick={() => remove(t.id)}>Done</button>
        </li>
      ))}
    </ul>
  )
}
// PRACTICE: show "X tasks left" above the list.
