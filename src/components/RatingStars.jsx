import { useCart } from '../context/CartContext.jsx'

export default function RatingStars({ id, size = 18 }) {
  const { ratings, rate } = useCart()
  const current = Number(ratings[id] || 0)
  return (
    <div className="stars">
      {[1,2,3,4,5].map((v) => (
        <button key={v} aria-label={`Rate ${v}`} className={"star" + (v <= current ? " filled" : "")} onClick={() => rate(id, v)} style={{ fontSize: size }}>
          ★
        </button>
      ))}
    </div>
  )
}










