import { useState } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'

export function LoginPage({ onLogin }) {
	const [signup, setSignup] = useState(false)
	const [error, setError] = useState('')

	return <main className="inner-page account-page"><Breadcrumbs current="Login" /><h1>{signup ? 'Opret bruger' : 'Login'}</h1><p>Indtast dit brugernavn og password for at {signup ? 'oprette en bruger' : 'logge ind'}.</p><form onSubmit={event => { event.preventDefault(); const data = new FormData(event.currentTarget); if (data.get('password').length < 6) return setError('Password skal være mindst 6 tegn.'); onLogin(data.get('username')) }}><input required minLength="2" name="username" placeholder="Indtast dit brugernavn" aria-label="Brugernavn" />{signup && <input required type="email" name="email" placeholder="Indtast din email" aria-label="Email" />}<input required minLength="6" type="password" name="password" placeholder="Indtast dit password" aria-label="Password" />{error && <small>{error}</small>}<button>{signup ? 'OPRET' : 'LOGIN'}</button></form><button className="account-switch" onClick={() => { setSignup(value => !value); setError('') }}>{signup ? 'Har du allerede en bruger? Login' : 'Ny bruger? Opret dig her'}</button></main>
}

