// Teaching content for each lesson, in the same order as LESSONS in App.jsx.
// theory: short explanation | examples: code with comments
// mistake: a common error and its fix | practice: your task

export const CONTENT = [
  // 1. JSX
  {
    theory: [
      'JSX is a syntax that looks like HTML but lives inside JavaScript.',
      'Curly braces { } let you show any JavaScript expression in your UI.',
      'A component returns one parent element. Use <>...</> if you do not want an extra div.',
    ],
    examples: [
      {
        title: 'Values and expressions',
        code: `function Welcome() {
  const user = 'Sara'
  const skills = 3

  return (
    // The fragment <>...</> groups elements without adding a div
    <>
      <h1>Hello, {user}</h1>          {/* a variable */}
      <p>You know {skills + 1} things</p> {/* a calculation */}
      <p className="note">Keep going</p>   {/* className, not class */}
    </>
  )
}`,
      },
    ],
    mistake: {
      wrong: `return <p style="color: green">Hi</p>`,
      right: `return <p style={{ color: 'green' }}>Hi</p>`,
      why: 'In JSX, style takes a JavaScript object, not a text string.',
    },
    practice: 'Show your own name and 3 skills.',
  },
  // 2. Components and props
  {
    theory: [
      'A component is a function that returns UI. Its name starts with a capital letter.',
      'Props are the inputs a parent passes to a child.',
      'Props are read-only. The child uses them but does not change them.',
    ],
    examples: [
      {
        title: 'Passing props from parent to child',
        code: `// Child: receives props. "level" has a default value
function SkillCard({ title, level = 'Beginner' }) {
  return <p>{title}: {level}</p>
}

// Parent: decides what each card shows
function App() {
  return (
    <>
      <SkillCard title="CSS" level="Comfortable" />
      <SkillCard title="Hooks" />  {/* uses the default level */}
    </>
  )
}`,
      },
      {
        title: 'The special children prop',
        code: `// Whatever you put between the tags arrives as "children"
function Card({ children }) {
  return <div className="card">{children}</div>
}

function App() {
  return (
    <Card>
      <h2>Any content can go here</h2>
    </Card>
  )
}`,
      },
    ],
    mistake: {
      wrong: `function Price(props) {
  props.amount = 0   // changing a prop
  return <p>{props.amount}</p>
}`,
      right: `function Price({ amount }) {
  const finalAmount = amount * 0.9  // make a new value
  return <p>{finalAmount}</p>
}`,
      why: 'Props belong to the parent. Create a new value instead of editing them.',
    },
    practice: 'Add an "icon" prop and show it on each card.',
  },
  // 3. Events
  {
    theory: [
      'Events let your app respond to clicks, typing and other actions.',
      'Event names use camelCase: onClick, onChange, onSubmit.',
      'You give React a function, and React calls it when the event happens.',
    ],
    examples: [
      {
        title: 'Three common ways to handle events',
        code: `function Buttons() {
  function sayHello() {
    alert('Hello')
  }
  const greet = (name) => alert('Hi ' + name)

  return (
    <>
      {/* 1. Pass the function itself */}
      <button onClick={sayHello}>Hello</button>

      {/* 2. Need an argument? Wrap it in an arrow function */}
      <button onClick={() => greet('Ali')}>Greet Ali</button>

      {/* 3. The event object gives you the typed text */}
      <input onChange={(e) => console.log(e.target.value)} />
    </>
  )
}`,
      },
    ],
    mistake: {
      wrong: `<button onClick={greet('Ali')}>Greet</button>`,
      right: `<button onClick={() => greet('Ali')}>Greet</button>`,
      why: 'greet(...) runs during rendering. The arrow function waits for the click.',
    },
    practice: 'Add onMouseEnter to a box and log a message.',
  },
  // 4. useState
  {
    theory: [
      'State is the memory of a component.',
      'useState returns two things: the current value and a function to update it.',
      'Setting a new value asks React to render again. The current render keeps the old value.',
    ],
    examples: [
      {
        title: 'Updating from the previous value',
        code: `import { useState } from 'react'

function Counter() {
  // [value, setter] = useState(starting value)
  const [count, setCount] = useState(0)

  function addThree() {
    // Each update receives the latest pending value, so this adds 3
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    setCount((c) => c + 1)
  }

  return <button onClick={addThree}>{count}</button>
}`,
      },
      {
        title: 'Object state: copy, then change',
        code: `import { useState } from 'react'

function Profile() {
  const [user, setUser] = useState({ name: 'Sara', city: 'Lahore' })

  // ...user copies the old fields, then city is replaced
  const move = () => setUser({ ...user, city: 'Karachi' })

  return <button onClick={move}>{user.name}: {user.city}</button>
}`,
      },
    ],
    mistake: {
      wrong: `user.city = 'Karachi'
setUser(user)   // same object`,
      right: `setUser({ ...user, city: 'Karachi' })  // new object`,
      why: 'React sees the same object and can skip the update.',
    },
    practice: 'Add a "+5" button that calls setCount(c => c + 1) five times.',
  },
  // 5. Lists and conditions
  {
    theory: [
      'map() turns an array of data into a list of elements.',
      'Each item needs a key so React can tell items apart. Use a stable, unique id.',
      'Use && to show something or nothing, and ?: to choose between two things.',
    ],
    examples: [
      {
        title: 'List with conditions',
        code: `const users = [
  { id: 1, name: 'Ali', online: true },
  { id: 2, name: 'Sara', online: false },
]

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
          {user.online ? ' (online)' : ' (offline)'}  {/* either / or */}
          {user.online && <button>Chat</button>}      {/* only if true */}
        </li>
      ))}
    </ul>
  )
}`,
      },
    ],
    mistake: {
      wrong: `{items.length && <p>You have items</p>}`,
      right: `{items.length > 0 && <p>You have items</p>}`,
      why: 'When length is 0, the first version prints 0 on the screen.',
    },
    practice: 'Show "X tasks left" above the list.',
  },
  // 6. Forms
  {
    theory: [
      'In a controlled input, React state holds what the input shows.',
      'value reads from state, and onChange writes to state.',
      'Call e.preventDefault() to stop the page reloading on submit.',
    ],
    examples: [
      {
        title: 'One state object for many inputs',
        code: `import { useState } from 'react'

function Signup() {
  const [form, setForm] = useState({ name: '', email: '' })

  function handleChange(e) {
    const { name, value } = e.target   // which input, and its text
    setForm({ ...form, [name]: value }) // update only that field
  }

  function handleSubmit(e) {
    e.preventDefault()  // no page reload
    console.log(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <button>Sign up</button>
    </form>
  )
}`,
      },
    ],
    mistake: {
      wrong: `<input value={name} />`,
      right: `<input value={name} onChange={(e) => setName(e.target.value)} />`,
      why: 'Without onChange, the user cannot change a controlled input.',
    },
    practice: 'Add a name field and validate it.',
  },
  // 7. useEffect
  {
    theory: [
      'useEffect connects your component to something outside React, such as a timer or server.',
      'The dependency array lists the reactive values the effect uses. It controls when it runs again.',
      'A cleanup function stops the old work before the next run and when the component is removed.',
    ],
    examples: [
      {
        title: 'The dependency array',
        code: `useEffect(() => { /* after every render */ })
useEffect(() => { /* after the first mount */ }, [])
useEffect(() => { /* after mount, and when userId changes */ }, [userId])`,
      },
      {
        title: 'Event listener with cleanup',
        code: `import { useEffect, useState } from 'react'

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    window.addEventListener('resize', update)    // 1. start

    return () => {
      window.removeEventListener('resize', update) // 2. clean up
    }
  }, [])  // this effect uses no props or state

  return <p>Width: {width}px</p>
}`,
      },
    ],
    mistake: {
      wrong: `const [total, setTotal] = useState(0)

useEffect(() => {
  setTotal(price * quantity)
}, [price, quantity])`,
      right: `const total = price * quantity  // calculate while rendering`,
      why: 'If a value comes from props or state, you usually do not need an effect.',
    },
    practice: 'Update document.title with the seconds using a second effect.',
  },
  // 8. useRef
  {
    theory: [
      'useRef gives you a box with a .current value that survives re-renders.',
      'Changing .current does not re-render the component.',
      'Use it for DOM elements and timer ids. Use state for values shown on screen.',
    ],
    examples: [
      {
        title: 'Keeping a timer id',
        code: `import { useEffect, useRef } from 'react'

function Delayed() {
  const timerId = useRef(null)

  function start() {
    clearTimeout(timerId.current)  // cancel the earlier timer
    timerId.current = setTimeout(() => alert('Done'), 2000)
  }

  const cancel = () => clearTimeout(timerId.current)

  // Clear the timer if the component is removed
  useEffect(() => () => clearTimeout(timerId.current), [])

  return (
    <>
      <button onClick={start}>Start</button>
      <button onClick={cancel}>Cancel</button>
    </>
  )
}`,
      },
    ],
    mistake: {
      wrong: `const count = useRef(0)
// the screen does not update on click
<button onClick={() => count.current++}>{count.current}</button>`,
      right: `const [count, setCount] = useState(0)
<button onClick={() => setCount(count + 1)}>{count}</button>`,
      why: 'A ref change does not trigger a render.',
    },
    practice: 'Build a "scroll to bottom" button with a ref.',
  },
  // 9. useContext
  {
    theory: [
      'Prop drilling means passing props through components that do not need them.',
      'Context lets a deep child read a value directly.',
      'Three steps: create the context, provide a value, read it with useContext.',
    ],
    examples: [
      {
        title: 'The three steps',
        code: `import { createContext, useContext } from 'react'

// Step 1: create (the argument is the default value)
const UserContext = createContext('Guest')

function Greeting() {
  // Step 3: read the nearest provided value
  const name = useContext(UserContext)
  return <p>Welcome, {name}</p>
}

function App() {
  // Step 2: provide a value to everything inside
  return (
    <UserContext.Provider value="Sara">
      <Greeting />
    </UserContext.Provider>
  )
}`,
      },
    ],
    mistake: {
      wrong: `function App() {
  return (
    <>
      <UserContext.Provider value="Sara"></UserContext.Provider>
      <Greeting />   {/* outside: shows Guest */}
    </>
  )
}`,
      right: `<UserContext.Provider value="Sara">
  <Greeting />     {/* inside: shows Sara */}
</UserContext.Provider>`,
      why: 'Only components inside the provider receive its value.',
    },
    practice: "Create a UserContext and show the user's name in a child.",
  },
  // 10. useReducer
  {
    theory: [
      'useReducer is useful when state has several related actions.',
      'dispatch sends an action. The reducer reads it and returns the next state.',
      'A reducer must be pure: no API calls, and no changing the old state.',
    ],
    examples: [
      {
        title: 'Todo reducer',
        code: `// state = current todos, action = what happened
function todoReducer(todos, action) {
  switch (action.type) {
    case 'add':
      // new array with the new item at the end
      return [...todos, { id: action.id, text: action.text }]
    case 'delete':
      // new array without the chosen item
      return todos.filter((t) => t.id !== action.id)
    default:
      throw new Error('Unknown action')
  }
}

// Inside a component:
// const [todos, dispatch] = useReducer(todoReducer, [])
// dispatch({ type: 'add', id: 1, text: 'Learn React' })`,
      },
    ],
    mistake: {
      wrong: `case 'add':
  state.items.push(action.item)  // changes old state
  return state`,
      right: `case 'add':
  return { ...state, items: [...state.items, action.item] }`,
      why: 'Return a new object so React can see the change.',
    },
    practice: 'Add a "remove" action that never goes below zero.',
  },
  // 11. useMemo and useCallback
  {
    theory: [
      'useMemo remembers the result of a calculation.',
      'useCallback remembers a function between renders.',
      'They are only for performance. Write simple code first, and add them when there is a real cost.',
    ],
    examples: [
      {
        title: 'Side by side',
        code: `// Recalculate only when "products" changes
const total = useMemo(
  () => products.reduce((sum, p) => sum + p.price, 0),
  [products],
)

// Keep the same function while the dependencies stay the same
const handleDelete = useCallback((id) => {
  setProducts((list) => list.filter((p) => p.id !== id))
}, [])

// This helps when the child is wrapped in memo()
// <ProductList onDelete={handleDelete} />`,
      },
    ],
    mistake: {
      wrong: `const results = useMemo(() => search(items, query), [])`,
      right: `const results = useMemo(() => search(items, query), [items, query])`,
      why: 'A missing dependency leaves you with old results.',
    },
    practice: 'Open the console. Remove useCallback and compare the render logs.',
  },
  // 12. Custom hooks
  {
    theory: [
      'A custom hook is your own function that uses React hooks.',
      'Its name starts with "use". It lets you reuse logic, not UI.',
      'Each call gets separate state. Call hooks at the top level, not inside loops or conditions.',
    ],
    examples: [
      {
        title: 'useToggle',
        code: `import { useState } from 'react'

// The reusable logic
function useToggle(start = false) {
  const [on, setOn] = useState(start)
  const toggle = () => setOn((value) => !value)
  return [on, toggle]
}

// Using it
function Menu() {
  const [open, toggleOpen] = useToggle()

  return (
    <>
      <button onClick={toggleOpen}>Menu</button>
      {open && <p>Menu items</p>}
    </>
  )
}`,
      },
    ],
    mistake: {
      wrong: `if (isLoggedIn) {
  const [name, setName] = useState('')  // hook inside a condition
}`,
      right: `const [name, setName] = useState('')    // top level
// use the condition later, in your logic or JSX`,
      why: 'React depends on hooks being called in the same order on every render.',
    },
    practice: 'Write your own useToggle hook in src/hooks and use it in this lesson.',
  },
]
