import { Breadcrumbs } from '../components/Breadcrumbs'
import { imagePaths } from '../data/content'

export function NewsDetailPage({ article, news }) {
	if (!article) return <NotFound />

	return <main className="inner-page detail-page"><Breadcrumbs current="Nyheder" /><h1>{article.title}</h1><p className="detail-date">{article.date}</p><div className="news-detail-layout"><article><img className="detail-main-image" src={article.image || imagePaths.news} alt={article.title} /><p>{article.content || article.excerpt}</p><p>Hemmeligheden bag vores brød ligger i de små detaljer. Vi arbejder med tålmodighed, gode råvarer og respekt for det håndværk, der gør en forskel.</p><p>Hos Bagtanker bager vi hver dag med lysten til at give Aalborg noget godt at samles om.</p></article><aside className="search-news"><strong>Søg også...</strong>{news.map(item => <a href={`#/nyheder/${item.id}`} key={item.id}>{item.date}<br />{item.title}</a>)}</aside></div></main>
}

export function ProductDetailPage({ product }) { if (!product) return <NotFound />; return <main className="inner-page detail-page product-detail-page"><Breadcrumbs current="Produkter / Surdejsbrød" /><h1>{product.name}</h1><div className="product-detail-top"><img src={imagePaths.sourdough} alt={product.name} /><div><p>Ingredienserne er ikke ligefrem noget, der vil rynke dine øjenbryn. Tværtimod! Kærnen på et surdejsbrød kræver kun få, men gode ingredienser.</p><p>En god surdej kræver tid, ro og kærlighed. Vi bager den sprød og gylden hver morgen.</p></div><aside className="recipe-panel"><strong>Opskrift</strong><span>Varighed: 24 timer</span><span>Antal: 12 stk</span><span>50 g surdej</span><span>3 dl lunkent vand</span><span>600 g hvedemel</span><span>2 dl Sprøjte Zero</span></aside></div><p className="detail-paragraph">Surdej er en levende kultur, som kræver opmærksomhed. Vi lader dejen udvikle sin smag langsomt, så du får et brød med karakter og en sprød skorpe.</p><h2 className="price-line">Pris: {product.price},00 DKK</h2><Comments /> </main> }

function Comments() { return <section className="detail-comments"><h2>Kommentarer</h2>{['Benny Bomstærk', 'Benny Bomstærk', 'Benny Bomstærk'].map((name, index) => <div className="detail-comment" key={`${name}-${index}`}><div className="comment-avatar">BB</div><div><strong>{name}</strong><small>12. juni 2024, 14:52</small><p>Fantastisk oplevelse! Et af familiens morgenfavoritter.</p></div></div>)}<form><input required placeholder="Skriv kommentar" aria-label="Skriv kommentar" /><button>→</button></form></section> }

function NotFound() { return <main className="inner-page"><h1>Indholdet blev ikke fundet</h1><a href="#/">Til forsiden</a></main> }
