import { useRef, useState } from 'react'

// CONCEPT: useRef keeps a value between renders WITHOUT re-rendering.
// Common uses: reaching a DOM element, storing timer ids.
export default function UseRef() {
  const inputRef = useRef(null)  // will point to the input element
  const clicks = useRef(0)  // remembered, but no re-render
  const [shown, setShown] = useState(0)  // shown on screen, so it is state

  return (
    <div className="row">
      <input ref={inputRef} placeholder="Focus me" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => { clicks.current += 1 }}>Count silently</button>
      <button onClick={() => setShown(clicks.current)}>Show: {shown}</button>
    </div>
  )
}
// PRACTICE: build a "scroll to bottom" button with a ref.
