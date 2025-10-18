import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load('cart', {}))
  const [ratings, setRatings] = useState(() => load('ratings', {}))

  useEffect(() => { save('cart', cart) }, [cart])
  useEffect(() => { save('ratings', ratings) }, [ratings])

  const add = (id, qty = 1) => setCart(c => ({ ...c, [id]: (c[id] || 0) + qty }))
  const dec = (id) => setCart(c => { const n = { ...c }; if (!n[id]) return n; n[id] -= 1; if (n[id] <= 0) delete n[id]; return n })
  const delItem = (id) => setCart(c => { const n = { ...c }; delete n[id]; return n })
  const clear = () => setCart({})

  const rate = (id, stars) => setRatings(r => ({ ...r, [id]: stars }))

  const value = useMemo(() => ({ cart, add, dec, delItem, clear, ratings, rate }), [cart, ratings])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}










