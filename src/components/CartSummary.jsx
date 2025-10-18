import { useCart } from '../context/CartContext.jsx'

export default function CartSummary({ catalog }) {
  const { cart, add, dec, delItem, clear } = useCart()
  const entries = Object.entries(cart)
  const totals = entries.reduce((acc, [id, qty]) => {
    const p = catalog.find(x => x.id === id)
    if (!p) return acc
    acc.count += qty
    acc.total += qty * p.price
    return acc
  }, { count: 0, total: 0 })

  if (entries.length === 0) return <div className="cart-panel-inner">Cart is empty.</div>
  return (
    <div className="cart-panel-inner">
      <ul className="cart-items">
        {entries.map(([id, qty]) => {
          const p = catalog.find(x => x.id === id)
          if (!p) return null
          return (
            <li className="cart-item" key={id}>
              <img src={p.image} alt={p.title} />
              <div>
                <div style={{ fontWeight: 600 }}>{p.title}</div>
                <div className="muted">${p.price.toFixed(2)} × {qty}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-secondary" onClick={() => dec(id)}>−</button>
                <button className="btn" onClick={() => add(id)}>+</button>
                <button className="btn" style={{ background: 'var(--danger)' }} onClick={() => delItem(id)}>×</button>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="cart-summary"><span>Total</span><strong>${totals.total.toFixed(2)}</strong></div>
      <button className="btn btn-secondary" onClick={clear}>Clear Cart</button>
    </div>
  )
}










