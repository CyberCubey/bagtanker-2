import { useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { LeafletMap } from '../components/LeafletMap'

export function ContactPage({ onMessage }) {
  const [sent, setSent] = useState(false)

  return <main className="inner-page contact-page">
    <Breadcrumbs current="Kontakt" /><h1>Kontakt os</h1><p className="contact-intro">Udfyld og send formularen og vi vil hurtigst muligt besvare dine spørgsmål.</p>
    <div className="contact-columns"><form onSubmit={event => { event.preventDefault(); setSent(true); onMessage('Tak for din besked. Vi vender tilbage hurtigst muligt.') }}><input required placeholder="Indtast dit navn" aria-label="Dit navn" /><input required type="email" placeholder="Indtast din email" aria-label="Din email" /><textarea required minLength="10" placeholder="Skriv en besked" aria-label="Skriv en besked" /><button>{sent ? 'SENDT' : 'SEND'}</button></form><LeafletMap /></div>
  </main>
}
