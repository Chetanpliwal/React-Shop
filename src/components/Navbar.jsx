import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { cart } = useCart()
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" to="/">ShopLite</Link>
        <div style={{ justifySelf: 'end' }}>
          <span className="cart-badge">🛒 {count}</span>
        </div>
      </div>
    </header>
  )
}










