import { Link } from 'react-router-dom'
import DayCard from '../components/DayCard'
import { useApp } from '../context'
import { products } from '../data/products'

const code = `const { cart, addToCart } = useApp()

<button onClick={() => addToCart(product)}>Add to cart</button>
// The navbar reads the same cart: no props passed down.`

export default function Shop() {
  const { cart, addToCart, clearCart } = useApp()
  const total = cart.reduce((sum, p) => sum + p.price, 0)

  return (
    <DayCard day={9} title="Shop with cart" learned="Context shares state across the whole app. The cart count in the navbar and the dark mode button both use it." code={code}
      steps={["I made one context that holds the theme, cart and user.", "I wrapped <App /> with the provider in main.jsx.", "The navbar and the shop both read the cart with useApp().", "I used reduce() to add up the total price."]}
      challenge="Add a quantity counter so the same item isn't listed twice."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {products.map((p) => (
          <div key={p.id} className="rounded border border-stone-300 p-4 dark:border-white/10">
            <p className="text-4xl">{p.emoji}</p>
            <Link to={`/shop/${p.id}`} className="font-semibold hover:text-accent">{p.name}</Link>
            <p className="text-sm text-stone-500">${p.price}</p>
            <button onClick={() => addToCart(p)} className="mt-2 rounded bg-accent dark:text-stone-900 px-3 py-1.5 hover:opacity-90 text-sm font-medium text-white">Add to cart</button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-stone-300 pt-4 dark:border-white/10">
        <p className="font-semibold">{cart.length} items, total ${total}</p>
        {cart.length > 0 && <button onClick={clearCart} className="text-sm text-red-500">Empty cart</button>}
      </div>
    </DayCard>
  )
}
