import CodeBlock from './CodeBlock.jsx'

// One teaching page: theory, demo, code, mistake, practice
export default function Lesson({ title, summary, Demo, source, content }) {
  const { theory, examples, mistake, practice } = content

  return (
    <article className="lesson">
      <h1>{title}</h1>
      <p className="lead">{summary}</p>

      <h2>Understand the concept</h2>
      <ul className="theory">
        {theory.map((point) => <li key={point}>{point}</li>)}
      </ul>

      <h2>Try the live demo</h2>
      <div className="demo"><Demo /></div>
      <details>
        <summary>See the code behind this demo</summary>
        <CodeBlock code={source.trim()} label="Demo source code" />
      </details>

      <h2>Code examples</h2>
      {examples.map((example) => (
        <CodeBlock key={example.title} code={example.code} label={example.title} />
      ))}

      <h2>Common mistake</h2>
      <p>{mistake.why}</p>
      <div className="compare">
        <CodeBlock code={mistake.wrong} label="Avoid this" />
        <CodeBlock code={mistake.right} label="Do this" />
      </div>

      <section className="practice">
        <h2>Your turn</h2>
        <p>{practice}</p>
      </section>
    </article>
  )
}
