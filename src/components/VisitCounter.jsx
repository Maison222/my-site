import { useEffect, useState } from 'react'

// Saves the number with Abacus, a free counting service.
// On your own computer it uses a separate test number.
const KEY = import.meta.env.DEV ? 'visits-test' : 'visits'
const API = 'https://abacus.jasoncameron.dev'

async function ask(action) {
  const res = await fetch(`${API}/${action}/ameliewichert.com/${KEY}`)
  if (action === 'get' && res.status === 404) return 0 // nobody has clicked yet
  if (!res.ok) throw new Error('Counter not available')
  return (await res.json()).value
}

export default function VisitCounter() {
  const [count, setCount] = useState(null)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    ask('get').then((n) => setCount((c) => c ?? n)).catch(() => {})
  }, [])

  async function click() {
    setBusy(true)
    try {
      setCount(await ask('hit'))
      setFailed(false)
    } catch {
      setFailed(true)
    }
    setBusy(false)
  }

  let text = ''
  if (failed) text = 'The counter isn’t working right now. Try again later.'
  else if (count !== null) text = `${count.toLocaleString('en')} ${count === 1 ? 'person' : 'people'} said hi!`

  return (
    <div className="visits">
      <button type="button" className="button" onClick={click} disabled={busy}>Click on Visit!</button>
      <p aria-live="polite">{text}</p>
    </div>
  )
}
