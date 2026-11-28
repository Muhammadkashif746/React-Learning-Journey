import { useState } from 'react'

// Colors comments so learners can spot explanations quickly
const COMMENT = /(\{\/\*.*?\*\/\}|\/\*.*?\*\/|(?<=^|\s)\/\/.*$)/gm

export default function CodeBlock({ code, label }) {
  const [status, setStatus] = useState('Copy')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus('Copied')
    } catch {
      setStatus('Copy failed')
    }
    setTimeout(() => setStatus('Copy'), 1500)
  }

  return (
    <figure className="code">
      <figcaption>
        <span>{label}</span>
        <button type="button" onClick={copy}>{status}</button>
      </figcaption>
      <pre tabIndex="0">
        <code>
          {/* split() with a group puts comments at odd positions */}
          {code.split(COMMENT).map((part, i) =>
            i % 2 ? <span className="comment" key={i}>{part}</span> : part,
          )}
        </code>
      </pre>
    </figure>
  )
}
