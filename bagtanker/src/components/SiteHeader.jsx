import { categories } from '../data/content'

export function SiteHeader({ home = false, onMenu }) {
  return <>
    <header className={`site-header ${home ? 'site-header-home' : ''}`}>
      <a className="brand" href="#/" aria-label="Bagtanker forside"><span>Bag</span>tanker</a>

      <button className="burger-button" onClick={onMenu} aria-label="Åbn menu"><i></i><i></i><i></i></button>
    </header>
    {!home && <nav className="category-bar" aria-label="Produktkategorier">{categories.map(category => <a key={category} href={`#/produkter?category=${encodeURIComponent(category)}`}>{category}</a>)}</nav>}
  </>
}
