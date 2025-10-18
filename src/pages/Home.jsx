import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import CartSummary from '../components/CartSummary.jsx'

const CATALOG = [
  { id: 'bamboo-bottle', title: 'Bamboo Water Bottle', price: 24.99, category: 'Home', image: 'https://bombayrunning.co/wp-content/uploads/2021/01/72e2c697-21e7-45ac-9487-35d4d8e30780-768x1024.jpeg', description: 'Reusable bamboo-insulated bottle that keeps drinks cool or hot for hours.' },
  { id: 'organic-cotton-bag', title: 'Organic Cotton Tote', price: 14.5, category: 'Fashion', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAmWDGbJttDntifMTglUuT5h9zrU9RJukBsw&s', description: 'Durable tote made from 100% organic cotton for everyday errands.' },
  { id: 'steel-straws', title: 'Stainless Steel Straws (6)', price: 9.99, category: 'Kitchen', image: 'https://5.imimg.com/data5/TT/AL/ZR/SELLER-72653721/six-bent-straws-1000x1000.jpg', description: 'Eco-friendly straws with cleaning brush, perfect for smoothies and iced coffee.' },
  { id: 'soy-candle', title: 'Soy Wax Candle', price: 12.0, category: 'Home', image: 'https://tiimg.tistatic.com/fp/1/008/993/soya-wax-candles-902.jpg', description: 'Hand-poured soy candle with essential oils. Clean burn, calming scent.' },
  { id: 'recycled-notebook', title: 'Recycled Paper Notebook', price: 7.99, category: 'Office', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR18E_uDTYN-SJTo95s0HnYGACpdKuh237_-w&s', description: 'A5 dotted notebook made with recycled paper and soy-based inks.' },
  { id: 'bamboo-cutlery', title: 'Bamboo Travel Cutlery', price: 11.75, category: 'Kitchen', image: 'https://m.media-amazon.com/images/I/61YTfcLFUyL.jpg', description: 'Lightweight, reusable cutlery set in a washable pouch. Great for picnics.' },
  { id: 'ceramic-mug', title: 'Insulated Ceramic Mug', price: 19.0, category: 'Kitchen', image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop', description: 'Double-wall ceramic mug that keeps your coffee hot longer.' },
  { id: 'eco-toothbrush', title: 'Eco Bamboo Toothbrush (2 pack)', price: 6.5, category: 'Personal Care', image: 'https://www.drodin.in/cdn/shop/files/1_1200x1200.png?v=1753680907', description: 'Soft bristle bamboo toothbrushes packaged without plastic.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')

  const cats = useMemo(() => ['all', ...Array.from(new Set(CATALOG.map(p => p.category)))], [])
  const list = useMemo(() => CATALOG.filter(p => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    const matchesCat = cat === 'all' || p.category === cat
    return matchesQuery && matchesCat
  }), [query, cat])

  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <h1>React Shop – eco essentials</h1>
          <p className="muted">Flip a card for details, add to cart, or open the product page.</p>
          <div className="search" role="search" aria-label="Search products">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products…" aria-label="Search" />
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category">
              {cats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button className="btn" onClick={() => { /* no-op button for layout */ }}>Search</button>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18 }}>
          <div>
            <div className="product-grid">
              {list.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
          <aside className="cart-panel" style={{ position: 'sticky', top: 84, alignSelf: 'start', display: 'block' }}>
            <CartSummary catalog={CATALOG} />
          </aside>
        </div>
      </section>
    </main>
  )
}


