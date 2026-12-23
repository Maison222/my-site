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

// Remembers in this browser that the person already said hi, so they count once.
function alreadySaidHi() {
  try {
    return localStorage.getItem('said-hi') === 'yes'
  } catch {
    return false
  }
}

function rememberHi() {
  try {
    localStorage.setItem('said-hi', 'yes')
  } catch {
    // Some private windows block this. The button still works.
  }
}

export default function VisitCounter() {
  const [count, setCount] = useState(null)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(alreadySaidHi)

  useEffect(() => {
    ask('get').then((n) => setCount((c) => c ?? n)).catch(() => {})
  }, [])

  async function click() {
    setBusy(true)
    try {
      setCount(await ask('hit'))
      setDone(true)
      rememberHi()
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
      <button type="button" className="button" onClick={click} disabled={busy || done}>
        {done ? 'You said hi!' : 'Say hi!'}
      </button>
      <p aria-live="polite">{text}</p>
    </div>
  )
}
