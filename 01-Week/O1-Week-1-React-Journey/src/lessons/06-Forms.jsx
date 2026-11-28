import { useState } from 'react'

// CONCEPT: In a "controlled input", React state holds the input value.
export default function Forms() {
  const [email, setEmail] = useState('')  // what the input shows
  const [message, setMessage] = useState('')  // feedback after submit
  const isValid = /^\S+@\S+\.\S+$/.test(email) // derived value: no extra state needed

  function handleSubmit(e) {
    e.preventDefault() // stop page reload
    setMessage(`Saved: ${email}`)
    setEmail('')
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email" />
      <button disabled={!isValid}>Subscribe</button>
      <p>{message}</p>
    </form>
  )
}
// PRACTICE: add a name field and validate it.
