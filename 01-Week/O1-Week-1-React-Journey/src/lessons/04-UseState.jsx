import { useState } from 'react'

// CONCEPT: State is a component's memory. Changing it re-renders the UI.
// If the new value depends on the old one, use: setCount(c => c + 1)
export default function UseState() {
  const [count, setCount] = useState(0)  // 0 is the starting value

  return (
    <div className="row">
      <button onClick={() => setCount((c) => c - 1)}>-</button>
      <strong>{count}</strong>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
// PRACTICE: add a "+5" button that calls setCount(c => c + 1) five times.
