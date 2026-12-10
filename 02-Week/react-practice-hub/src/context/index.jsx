import { createContext, useContext, useEffect, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

// Day 9: theme, cart and login live here so any page can use them without passing props.
const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export function AppProviders({ children }) {
  const [dark, setDark] = useLocalStorage('hub-dark', false)
  const [user, setUser] = useLocalStorage('hub-user', null)
  const [cart, setCart] = useState([])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const value = {
    dark,
    toggleTheme: () => setDark((d) => !d),
    cart,
    addToCart: (product) => setCart((c) => [...c, product]),
    clearCart: () => setCart([]),
    user,
    login: setUser,
    logout: () => setUser(null),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
