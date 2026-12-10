import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2">That page doesn't exist.</p>
      <Link to="/" className="mt-4 inline-block text-accent">Go home</Link>
    </div>
  )
}
