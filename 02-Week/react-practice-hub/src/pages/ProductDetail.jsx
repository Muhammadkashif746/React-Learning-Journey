import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context'
import { products } from '../data/products'

// useParams gives me the :id from the URL, so /shop/2 gives id "2" (a string, so I convert it).
export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useApp()
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl">
        <p>We couldn't find that product.</p>
        <Link to="/shop" className="text-accent">Back to the shop</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl rounded border border-stone-300 bg-white p-8 dark:border-white/10 dark:bg-[#1a1815]">
      <Link to="/shop" className="text-sm text-accent">Back to the shop</Link>
      <p className="mt-4 text-6xl">{product.emoji}</p>
      <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
      <p className="mt-1 text-stone-600 dark:text-stone-300">{product.info}</p>
      <p className="mt-4 text-xl font-semibold">${product.price}</p>
      <button onClick={() => addToCart(product)} className="mt-4 rounded bg-accent dark:text-stone-900 px-4 py-2 hover:opacity-90 font-medium text-white">Add to cart</button>
    </div>
  )
}
