// CONCEPT: JSX lets you write HTML-like markup inside JavaScript.
// - Use {curly braces} to put JavaScript values in markup.
// - Use className instead of class.
// - A component must return one parent element (or a fragment <>...</>).
export default function Jsx() {
  const name = 'React'  // a normal JavaScript variable
  const year = new Date().getFullYear()  // JavaScript runs before the return

  return (
    <>
      <h3>Hello, {name}!</h3>
      <p>This year is {year}. 5 x 3 = {5 * 3}</p>
    </>
  )
}
// PRACTICE: show your own name and 3 skills.
