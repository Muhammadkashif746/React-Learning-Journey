import { useState } from 'react'
import DayCard from '../components/DayCard'

const questions = [
  { q: 'Which hook stores data inside a component?', options: ['useState', 'useRoute', 'useStyle'], answer: 'useState' },
  { q: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extra', 'JSON Extension'], answer: 'JavaScript XML' },
  { q: 'Which prop helps React track list items?', options: ['id', 'key', 'ref'], answer: 'key' },
]

const code = `const [picked, setPicked] = useState(null)

<button
  onClick={() => handlePick(option)}
  className={picked === option ? (isRight ? 'bg-green-500' : 'bg-red-500') : ''}
>`

export default function Quiz() {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)

  const current = questions[index]
  const finished = index >= questions.length

  function handlePick(option) {
    if (picked) return
    setPicked(option)
    if (option === current.answer) setScore((s) => s + 1)
  }

  function next() {
    setPicked(null)
    setIndex((i) => i + 1)
  }

  function restart() {
    setIndex(0)
    setScore(0)
    setPicked(null)
  }

  function optionStyle(option) {
    if (!picked) return 'hover:border-accent'
    if (option === current.answer) return 'border-green-500 bg-green-100 dark:bg-green-900'
    if (option === picked) return 'border-red-500 bg-red-100 dark:bg-red-900'
    return 'opacity-60'
  }

  return (
    <DayCard day={6} title="Quiz app" learned="Events run code when a user clicks. Conditional rendering shows different UI depending on state." code={code}
      steps={["I stored the question number, score and picked answer in three useState variables.", "I mapped over the options to make one button per answer.", "I used a ternary to turn the button green or red after you pick.", "When the question number passes the last question, the score screen shows instead."]}
      challenge="Add a fourth question, then add a 10 second timer for each question."
    >
      {finished ? (
        <div className="text-center">
          <p className="text-2xl font-bold">You scored {score} / {questions.length}</p>
          <button onClick={restart} className="mt-4 rounded bg-accent dark:text-stone-900 px-4 py-2 hover:opacity-90 font-medium text-white">Play again</button>
        </div>
      ) : (
        <>
          <p className="mb-1 text-sm text-stone-500">Question {index + 1} of {questions.length}</p>
          <h2 className="mb-4 text-xl font-semibold">{current.q}</h2>
          <div className="space-y-2">
            {current.options.map((option) => (
              <button key={option} onClick={() => handlePick(option)} className={`block w-full rounded border-2 border-stone-300 p-3 text-left dark:border-white/20 ${optionStyle(option)}`}>
                {option}
              </button>
            ))}
          </div>
          {picked && (
            <button onClick={next} className="mt-4 rounded bg-accent dark:text-stone-900 px-4 py-2 hover:opacity-90 font-medium text-white">
              {index === questions.length - 1 ? 'See score' : 'Next question'}
            </button>
          )}
        </>
      )}
    </DayCard>
  )
}
