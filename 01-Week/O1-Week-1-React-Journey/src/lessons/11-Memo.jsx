import { memo, useCallback, useMemo, useState } from 'react'

// CONCEPT: These are performance tools. Use them when you have a real cost.
// useMemo caches a RESULT. useCallback caches a FUNCTION.
// memo() skips re-rendering a child whose props did not change.
const PRODUCTS = ['Laptop', 'Mouse', 'Keyboard', 'Monitor', 'Headphones']

const ProductList = memo(function ProductList({ items, onPick }) {  // skips render if props are the same
  console.log('ProductList rendered')
  return (
    <div className="row">
      {items.map((p) => <button key={p} onClick={() => onPick(p)}>{p}</button>)}
    </div>
  )
})

export default function Memo() {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState('nothing')

  const filtered = useMemo(  // remember the filtered result
    () => PRODUCTS.filter((p) => p.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  const handlePick = useCallback((p) => setPicked(p), [])  // remember the function

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search products" />
      <p>Picked: {picked}</p>
      <ProductList items={filtered} onPick={handlePick} />
    </>
  )
}
// PRACTICE: open the console. Remove useCallback and compare the render logs.
