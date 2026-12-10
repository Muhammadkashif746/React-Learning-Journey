import { useState } from 'react'
import DayCard from '../components/DayCard'
import TaskBoard from '../components/TaskBoard'

const code = `{visible.map((task) => (
  <li key={task.id}>{task.text}</li>
))}

<input value={text} onChange={(e) => setText(e.target.value)} />`

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  return (
    <DayCard day={7} title="Task manager" learned="Render lists with .map() and unique keys. A controlled form keeps its input value in state. Refresh the page and the tasks disappear, which Day 8 fixes." code={code}
      steps={["I kept the input text in state, so the form is controlled.", "I showed the list with .map() and used task.id as the key.", "Add, toggle and delete all make a new array. I never change the old one.", "I filter the list before mapping to get All, Active and Done."]}
      challenge="Add an edit button that changes a task's text."
    >
      <TaskBoard tasks={tasks} setTasks={setTasks} />
    </DayCard>
  )
}
