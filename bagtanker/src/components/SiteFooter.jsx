import { useState } from 'react'
import { API_URL } from '../data/content'

export function SiteFooter({ onMessage }) {
  const [email, setEmail] = useState('')
  const submit = async (event) => {
    event.preventDefault()
    if (!email.includes('@')) return onMessage('Indtast en gyldig email.')
    try {
      await fetch(`${API_URL}/newsletter`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
    } catch { }

    setEmail('')
    onMessage('Tak. Du er nu tilmeldt Bagtankers nyhedsbrev.')
  }
  return <footer className="site-footer"><div><a className="footer-brand" href="#/">Bagtanker</a><p>Øster Uttrupvej 1<br />9000 Aalborg</p><p>Tlf: 12345678<br />Email: info@bagtanker.dk</p></div><div className="footer-newsletter"><h2>Tilmeld dig Bagtankers nyhedsbrev</h2><p>Få vores nyheder direkte i din indbakke</p><form onSubmit={submit}><input required type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Indtast din email" aria-label="Indtast din email" /><button>Tilmeld</button></form></div></footer>
}
