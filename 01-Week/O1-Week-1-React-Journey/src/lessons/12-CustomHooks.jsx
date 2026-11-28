import { useState } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// CONCEPT: A custom hook is a function starting with "use" that reuses
// stateful logic. Each component calling it gets its own state.
// Open src/hooks/ to read how both hooks work.
export default function CustomHooks() {
  const [note, setNote] = useLocalStorage('note', '')  // saved in the browser
  const [id, setId] = useState(1)  // which user to load
  // our own fetch hook returns data, loading and error
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`)

  return (
    <>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Type, then refresh page" aria-label="Note" />
      <p>{loading ? 'Loading...' : error ? error : `User: ${data.name} (${data.email})`}</p>
      <button onClick={() => setId((i) => (i % 10) + 1)}>Next user</button>
    </>
  )
}
// PRACTICE: write your own useToggle hook.
