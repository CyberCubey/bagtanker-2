import { Breadcrumbs } from '../components/Breadcrumbs'

export function NewsPage({ news }) {
  return <main className="inner-page news-page">
    <Breadcrumbs current="Nyheder" /><h1>Nyheder</h1>
    <div className="reference-news-list">{news.map(article => <a href={`#/nyheder/${article.id}`} className="reference-news-row" key={article.id}><img src={article.image} alt="" /><div><p>{article.date}</p><h2>{article.title}</h2><span>{article.excerpt}</span></div></a>)}</div>
  </main>
}
