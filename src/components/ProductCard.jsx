import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import RatingStars from './RatingStars.jsx'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const onCardClick = (e) => {
    const face = e.target.closest && e.target.closest('.product-face')
    const addBtn = e.target.closest && e.target.closest('.btn-add')
    if (addBtn) return
    if (face) {
      e.preventDefault()
      e.currentTarget.classList.toggle('flip')
    }
  }
  return (
    <Link to={`/product/${product.id}`} className="product-card" onClick={onCardClick} aria-label={product.title}>
      <div className="product-card-inner">
        <div className="product-face front">
          <img src={product.image} alt={product.title} />
          <div className="product-content">
            <h3 className="product-title">{product.title}</h3>
            <div className="product-actions">
              <span className="product-price">${product.price.toFixed(2)}</span>
              <button type="button" className="btn btn-add" onClick={(e) => { e.preventDefault(); add(product.id) }}>Add</button>
            </div>
            <RatingStars id={product.id} />
          </div>
        </div>
        <div className="product-face back">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-desc">{product.description}</p>
          <div className="product-actions">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <button type="button" className="btn btn-add" onClick={(e) => { e.preventDefault(); add(product.id) }}>Add to Cart</button>
          </div>
        </div>
      </div>
    </Link>
  )
}










