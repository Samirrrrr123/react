import { useState, useCallback } from 'react'

export function useFetch(asyncFn) {
  const [state, setState] = useState({
    loading: false,
    error: null,
  })

  const execute = useCallback(
    async (...args) => {
      setState((prev) => ({ ...prev, loading: true, error: null }))
      try {
        const result = await asyncFn(...args)
        setState((prev) => ({ ...prev, loading: false, error: null }))
        return result
      } catch (err) {
        const message = err?.message ?? 'Request failed'
        setState((prev) => ({ ...prev, loading: false, error: message }))
        return { data: null, error: message }
      }
    },
    [asyncFn]
  )

  return { ...state, execute }
}
