import { useEffect, useState } from 'react'

// CONCEPT: useEffect syncs a component with something outside React
// (timers, network, browser APIs).
//   [] runs after mount   [x] runs when x changes   no array: every render
// Return a cleanup function to stop what you started.
// In development, StrictMode runs effects an extra time to catch missing cleanup.
export default function UseEffect() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return  // paused: nothing to start
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)  // start the timer
    return () => clearInterval(id)  // cleanup: stop the timer
  }, [running])  // run again when "running" changes

  return (
    <div className="row">
      <strong>{seconds}s</strong>
      <button onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Start'}</button>
      <button onClick={() => { setRunning(false); setSeconds(0) }}>Reset</button>
    </div>
  )
}
// PRACTICE: update document.title with the seconds using a second effect.
