import { useMemo, useState } from 'react'
import { categories, imagePaths } from '../data/content'
import { Breadcrumbs } from '../components/Breadcrumbs'

export function ProductsPage({ products, onLike, queryString = '' }) {
  const params = new URLSearchParams(queryString)
  const requestedCategory = params.get('category') || 'Rundstykker'
  const category = categories.includes(requestedCategory) ? requestedCategory : 'Rundstykker'
  const [sort, setSort] = useState('featured')
  const visible = useMemo(
    () => products
      .filter(product => product.category === category || category === 'Alle')
      .sort((a, b) => sort === 'likes' ? b.likes - a.likes : sort === 'az' ? a.name.localeCompare(b.name) : a.id - b.id),
    [products, category, sort]
  )

  return <main className="inner-page products-page"><Breadcrumbs current="Produkter" /><div className="products-heading"><h1>{category}</h1><select value={sort} onChange={event => setSort(event.target.value)} aria-label="Sorter produkter"><option value="featured">Sorter</option><option value="az">Alfabetisk</option><option value="likes">Flest likes</option></select></div><div className="product-tabs">{categories.map(item => <a className={category === item ? 'selected' : ''} href={`#/produkter?category=${encodeURIComponent(item)}`} key={item}>{item}</a>)}</div><div className="reference-product-grid">{visible.map(product => <article className="reference-product" key={product.id}><a href={`#/produkter/${product.slug}`}><img src={imagePaths.sourdough} alt={product.name} /><div><h2>{product.name}</h2><p>{product.description}</p><span className="read-button">Læs mere</span><button className="reference-like" onClick={event => { event.preventDefault(); onLike(product.id) }}>{product.likes} ♡</button></div></a></article>)}</div></main>
}
