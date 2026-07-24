import { useCallback, useState } from 'react'

/**
 * Front-end submit lifecycle: idle -> pending -> done.
 *
 * There is no API behind these forms yet, so the pending state is a short,
 * honest stand-in that exercises the button's spinner and the success state.
 * Swap the timeout for the real request and the UI needs no changes.
 */
export default function usePendingSubmit({ validate, delay = 900 } = {}) {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const submit = useCallback(
    (event) => {
      event?.preventDefault?.()
      const found = validate ? validate() : {}
      setErrors(found)
      if (Object.keys(found).length > 0) return
      setStatus('pending')
      window.setTimeout(() => setStatus('done'), delay)
    },
    [validate, delay],
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setErrors({})
  }, [])

  return { status, errors, submit, reset, pending: status === 'pending', done: status === 'done' }
}
