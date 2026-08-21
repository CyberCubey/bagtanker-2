import { categories } from '../data/content'

export function MenuDrawer({ open, onClose }) {
  const links = [['Forside', '#/'], ['Produkter', '#/produkter'], ['Nyheder', '#/nyheder'], ['Kontakt', '#/kontakt'], ['Login', '#/login']]

  return <aside className={`menu-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <button className="drawer-close" onClick={onClose} aria-label="Luk menu">×</button>
    <nav>{links.map(([label, href]) => <a href={href} key={label} onClick={onClose}>{label}</a>)}</nav>
    <div className="drawer-category-links">{categories.map(category => <a href={`#/produkter?category=${encodeURIComponent(category)}`} key={category} onClick={onClose}>{category}</a>)}</div>
  </aside>
}
