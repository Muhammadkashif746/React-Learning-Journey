import { useEffect, useState } from 'react'
import DayCard from '../components/DayCard'
import TaskBoard from '../components/TaskBoard'
import useLocalStorage from '../hooks/useLocalStorage'

const code = `// Custom hook: state that survives a refresh
const [tasks, setTasks] = useLocalStorage('tasks', [])

// useEffect with cleanup
useEffect(() => {
  const timer = setInterval(() => setTime(new Date()), 1000)
  return () => clearInterval(timer)
}, [])`

export default function TasksPro() {
  const [tasks, setTasks] = useLocalStorage('hub-tasks', [])
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    document.title = `${tasks.filter((t) => !t.done).length} tasks left`
    return () => { document.title = 'Practice Hub' }
  }, [tasks])

  return (
    <DayCard day={8} title="Saved tasks" learned="useEffect runs code after render, like starting a timer or updating the tab title. A custom hook lets you reuse that logic. Refresh the page: your tasks stay." code={code}
      steps={["I wrote useLocalStorage once: it reads on load and saves when the value changes.", "I swapped useState for it on this page. Nothing else in TaskBoard changed.", "The clock uses setInterval inside useEffect, and the cleanup stops it when I leave the page.", "A second effect updates the tab title."]}
      challenge="Add a Clear completed button."
    >
      <p className="mb-4 text-sm text-stone-500">Live clock: {time.toLocaleTimeString()}</p>
      <TaskBoard tasks={tasks} setTasks={setTasks} />
    </DayCard>
  )
}
