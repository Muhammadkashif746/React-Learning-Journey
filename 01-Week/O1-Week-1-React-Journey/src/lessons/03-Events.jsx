// CONCEPT: Pass a FUNCTION to an event, don't call it.
//   onClick={sayHi}    correct
//   onClick={sayHi()}  wrong: runs during render
export default function Events() {
  const greet = (who) => alert(`Hello ${who}`)  // our event handler

  return (
    <div className="row">
      <button onClick={() => greet('developer')}>Click me</button>
      <input placeholder="Type and check console" onChange={(e) => console.log(e.target.value)} />
    </div>
  )
}
// PRACTICE: add onMouseEnter to a box and log a message.
