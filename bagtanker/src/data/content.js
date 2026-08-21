export const API_URL = 'http://localhost:4000/api'

export const categories = ['Rundstykker', 'Baguettes', 'Franskbrød', 'Kager', 'Rugbrød']


export const imagePaths = {
  homeDough: '/images/hero-dough.jpg',
  homeRye: '/images/rye-hero.jpg',
  homeBread: '/images/bread-table.jpg',
  homeCoffee: '/images/bakery.jpg',
  sourdough: '/images/surdejsbrød.jpg',
  news: '/images/bread.png',
}

export const fallbackProducts = [
  { id: 12, slug: 'surdejsbroed', name: 'Surdejsbrød', category: 'Rundstykker', description: 'Rundt brød med dyb smag og sprød skorpe.', price: 28, likes: 0, image: imagePaths.sourdough },
  { id: 13, slug: 'surdejsbroed', name: 'Surdejsbrød', category: 'Rundstykker', description: 'Rundt brød med dyb smag og sprød skorpe.', price: 28, likes: 0, image: imagePaths.sourdough },
  { id: 14, slug: 'surdejsbroed', name: 'Surdejsbrød', category: 'Rundstykker', description: 'Rundt brød med dyb smag og sprød skorpe.', price: 28, likes: 0, image: imagePaths.sourdough },
  { id: 15, slug: 'surdejsbroed', name: 'Surdejsbrød', category: 'Rundstykker', description: 'Rundt brød med dyb smag og sprød skorpe.', price: 28, likes: 0, image: imagePaths.sourdough },
]

export const fallbackNews = [
  { id: 1, title: 'Moderne Surdejsbrød: En Kulinarisk Favorit', date: '18. august 2024', excerpt: 'Surdejsbrød har gennem de seneste år oplevet en bemærkelsesværdig renæssance og er blevet en favorit i moderne køkkener.', image: imagePaths.news, content: 'Surdejsbrød har gennem de seneste år oplevet en bemærkelsesværdig renæssance og er blevet en favorit i moderne køkkener. Hemmeligheden bag surdejsbrødets popularitet ligger i både smag og sundhed.' },
]

export async function getData(path, fallback) {
  try {
    const response = await fetch(`${API_URL}${path}`, { headers: { Authorization: 'Bearer auth_secret_09dl' } })
    if (!response.ok) throw new Error('API ikke tilgængelig')
    const data = await response.json()
    return Array.isArray(data) ? data : data.products || data.news || data
  } catch {
    return fallback
  }
}
