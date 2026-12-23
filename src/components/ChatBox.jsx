import { useState } from 'react'
import { site } from '../data/content.js'

// Sends messages to your inbox through Web3Forms, so your email is never in the code.
export default function ChatBox() {
  const [state, setState] = useState('ready') // ready, sending, sent, failed
  const [sent, setSent] = useState('')

  if (!site.messageKey) {
    return import.meta.env.DEV ? (
      <p className="chat-missing">The chat box shows here after you add messageKey in src/data/content.js</p>
    ) : null
  }

  async function send(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: site.messageKey,
          subject: 'New message from ameliewichert.com',
        }),
      })
      if (!res.ok || !(await res.json()).success) throw new Error('Not sent')
      setSent(data.message)
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="chat">
      <p className="bubble">Hi! Send me a message and I’ll reply by email.</p>
      {state === 'sent' ? (
        <div aria-live="polite" className="chat-done">
          <p className="bubble bubble-you">{sent}</p>
          <p className="bubble">Got it, thank you!</p>
        </div>
      ) : (
        <form onSubmit={send}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Your email
            <input name="email" type="email" autoComplete="email" required maxLength={200} />
          </label>
          <label>
            Message
            <textarea name="message" rows={3} required maxLength={2000} />
          </label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
          <button type="submit" className="button" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send'}
          </button>
          {state === 'failed' && <p role="alert">Your message didn’t send. Check your internet and try again.</p>}
        </form>
      )}
    </div>
  )
}
