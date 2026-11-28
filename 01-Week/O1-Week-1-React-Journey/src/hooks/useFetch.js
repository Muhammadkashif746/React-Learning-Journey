import { useEffect, useState } from 'react'

export function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then((data) => setResult({ url, data, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ url, data: null, error: err.message })
      })

    return () => controller.abort()
  }, [url])

  const loading = result.url !== url
  return { data: loading ? null : result.data, error: loading ? null : result.error, loading }
}
