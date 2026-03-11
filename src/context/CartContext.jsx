import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'aurora:cart:v1'

const initialState = {
  isOpen: false,
  items: {},
  wishlist: {},
}

function clampQty(qty) {
  const n = Number(qty)
  if (Number.isNaN(n)) return 1
  return Math.max(1, Math.min(99, Math.round(n)))
}

function safeParse(json) {
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

function loadInitialState() {
  if (typeof window === 'undefined') return initialState
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return initialState
  const data = safeParse(raw)
  if (!data || typeof data !== 'object') return initialState

  const items = data.items && typeof data.items === 'object' ? data.items : {}
  const wishlist = data.wishlist && typeof data.wishlist === 'object' ? data.wishlist : {}

  return {
    ...initialState,
    items,
    wishlist,
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'OPEN':
      return { ...state, isOpen: true }
    case 'CLOSE':
      return { ...state, isOpen: false }
    case 'TOGGLE':
      return { ...state, isOpen: !state.isOpen }
    case 'ADD': {
      const { product, qty = 1 } = action
      const nextQty = clampQty(qty)
      const existing = state.items[product.id]
      return {
        ...state,
        isOpen: true,
        items: {
          ...state.items,
          [product.id]: {
            product,
            qty: clampQty((existing?.qty ?? 0) + nextQty),
          },
        },
      }
    }
    case 'REMOVE': {
      const { [action.productId]: _removed, ...rest } = state.items
      return { ...state, items: rest }
    }
    case 'SET_QTY': {
      const existing = state.items[action.productId]
      if (!existing) return state
      return {
        ...state,
        items: {
          ...state.items,
          [action.productId]: { ...existing, qty: clampQty(action.qty) },
        },
      }
    }
    case 'CLEAR':
      return { ...state, items: {} }
    case 'WISHLIST_TOGGLE': {
      const next = { ...state.wishlist }
      if (next[action.product.id]) delete next[action.product.id]
      else next[action.product.id] = action.product
      return { ...state, wishlist: next }
    }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, loadInitialState)

  useEffect(() => {
    const payload = {
      items: state.items,
      wishlist: state.wishlist,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [state.items, state.wishlist])

  const api = useMemo(() => {
    const itemsArray = Object.values(state.items)
    const count = itemsArray.reduce((acc, it) => acc + it.qty, 0)
    const subtotal = itemsArray.reduce((acc, it) => acc + it.qty * it.product.price, 0)

    return {
      isOpen: state.isOpen,
      items: itemsArray,
      itemsById: state.items,
      count,
      subtotal,
      openCart: () => dispatch({ type: 'OPEN' }),
      closeCart: () => dispatch({ type: 'CLOSE' }),
      toggleCart: () => dispatch({ type: 'TOGGLE' }),
      addToCart: (product, qty) => dispatch({ type: 'ADD', product, qty }),
      removeFromCart: (productId) => dispatch({ type: 'REMOVE', productId }),
      setQty: (productId, qty) => dispatch({ type: 'SET_QTY', productId, qty }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      wishlist: Object.values(state.wishlist),
      wishlistById: state.wishlist,
      toggleWishlist: (product) => dispatch({ type: 'WISHLIST_TOGGLE', product }),
    }
  }, [state.isOpen, state.items, state.wishlist])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

