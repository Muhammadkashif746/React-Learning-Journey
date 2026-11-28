import { createContext, useContext, useState } from 'react'

// CONCEPT: Context shares data with deep children without passing props
// through every level. Good for theme, logged-in user, language.
const ThemeContext = createContext('light')  // 1. create

function ThemedBox() {
  const theme = useContext(ThemeContext)  // 3. read
  return <div className={`box ${theme}`}>Current theme: {theme}</div>
}

function Middle() {
  return <ThemedBox /> // no props needed here
}

export default function UseContext() {
  const [theme, setTheme] = useState('light')

  return (
    <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Toggle theme</button>
      <Middle />
    </ThemeContext.Provider>
  )
}
// PRACTICE: create a UserContext and show the user's name in a child.
