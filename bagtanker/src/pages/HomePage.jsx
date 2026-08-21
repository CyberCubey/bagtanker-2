import { useEffect, useState } from 'react'
import { fallbackNews, imagePaths } from '../data/content'

export function HomePage({ news }) {
  const slides = [imagePaths.homeDough, imagePaths.homeRye, imagePaths.homeBread, imagePaths.homeCoffee]
  const featuredArticle = news.find(article => article.title === 'Moderne Surdejsbrød: En Kulinarisk Favorit') || fallbackNews[0]
  const frontPageNews = [featuredArticle, featuredArticle, featuredArticle]
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSlide(value => (value + 1) % slides.length), 6500)
    return () => clearInterval(timer)
  }, [slides.length])

  return <main className="home-page" style={{ backgroundImage: `linear-gradient(90deg, rgba(31, 34, 43, .34), rgba(31, 34, 43, .05)), url(${slides[slide]})` }}>
    <section className="home-news">
      <h1>Nyheder</h1>
      <div className="home-news-panel">{frontPageNews.map((article, index) => <a href={`#/nyheder/${article.id}`} className="home-news-item" key={`${article.id}-${index}`}><img src={imagePaths.news} alt="" /><div><p>{article.date}</p><strong>{article.title}</strong><span>{article.excerpt || article.teaser}</span></div></a>)}</div>
    </section>
    <div className="slide-dots">{slides.map((_, index) => <button key={index} onClick={() => setSlide(index)} className={index === slide ? 'active' : ''} aria-label={`Vis slide ${index + 1}`}></button>)}</div>
  </main>
}
