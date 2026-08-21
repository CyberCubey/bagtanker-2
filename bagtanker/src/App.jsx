import { useEffect, useState } from 'react'
import { getData, fallbackNews, fallbackProducts } from './data/content'
import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'
import { MenuDrawer } from './components/MenuDrawer'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { NewsPage } from './pages/NewsPage'
import { ContactPage } from './pages/ContactPage'
import { LoginPage } from './pages/AccountPages'
import { NewsDetailPage, ProductDetailPage } from './pages/DetailPages'
import './styles/site.css'

function App() {
  const [route, setRoute] = useState(window.location.hash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [products, setProducts] = useState(fallbackProducts)
  const [news, setNews] = useState(fallbackNews)

  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', updateRoute)

    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  useEffect(() => {
    getData('/news', fallbackNews)
      .then(data => Array.isArray(data) && data.length && setNews(data))
  }, [])

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => setMessage(''), 4000)

    return () => clearTimeout(timer)
  }, [message])

  const path = route.replace(/^#\/?/, '') || ''
  const [pathWithoutQuery, queryString = ''] = path.split('?')
  const [view, id] = pathWithoutQuery.split('/')
  const home = !view
  const login = name => { localStorage.setItem('bagtanker-user', name); window.location.hash = '/' }
  const like = productId => setProducts(items => items.map(item => item.id === productId ? { ...item, likes: item.likes + 1 } : item))

  let page = <HomePage news={news} />
  if (view === 'produkter' && id) page = <ProductDetailPage product={products.find(item => item.slug === id || String(item.id) === id)} />
  else if (view === 'produkter') page = <ProductsPage products={products} onLike={like} queryString={queryString} />
  else if (view === 'nyheder' && id) page = <NewsDetailPage article={news.find(item => String(item.id) === id)} news={news} />
  else if (view === 'nyheder') page = <NewsPage news={news} />
  else if (view === 'kontakt') page = <ContactPage onMessage={setMessage} />
  else if (view === 'login') page = <LoginPage onLogin={login} />
  return <div className="app">
    <SiteHeader home={home} onMenu={() => setMenuOpen(true)} />
    {page}
    {!home && <SiteFooter onMessage={setMessage} />}
    <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    {message && <div className="toast" role="status">{message}</div>}
  </div>
}

export default App
