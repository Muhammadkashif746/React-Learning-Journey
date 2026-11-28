import { useReducer } from 'react'

// CONCEPT: useReducer keeps related update logic in one pure function.
// You dispatch an action; the reducer returns the NEW state.
function cartReducer(state, action) {
  switch (action.type) {
    case 'add':  // return a new state object
      return { items: state.items + 1, total: state.total + action.price }
    case 'clear':
      return { items: 0, total: 0 }
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

export default function UseReducer() {
  const [cart, dispatch] = useReducer(cartReducer, { items: 0, total: 0 })  // reducer + starting state

  return (
    <div className="row">
      <button onClick={() => dispatch({ type: 'add', price: 500 })}>Add item (Rs 500)</button>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
      <strong>{cart.items} items, Rs {cart.total}</strong>
    </div>
  )
}
// PRACTICE: add a "remove" action that never goes below zero.
