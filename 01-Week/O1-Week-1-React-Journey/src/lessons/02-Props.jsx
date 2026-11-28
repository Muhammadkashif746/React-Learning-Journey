// CONCEPT: A component is a reusable function. Props are its inputs.
// Props are read-only: a child must never change them.
function SkillCard({ title, level = 'Beginner' }) {  // child component
  return (
    <div className="mini">
      <strong>{title}</strong>
      <span>{level}</span>
    </div>
  )
}

export default function Props() {
  return (
    <div className="row">
      <SkillCard title="HTML" level="Comfortable" />
      <SkillCard title="CSS" level="Comfortable" />
      <SkillCard title="Hooks" />
    </div>
  )
}
// PRACTICE: add an "icon" prop and show it on each card.
