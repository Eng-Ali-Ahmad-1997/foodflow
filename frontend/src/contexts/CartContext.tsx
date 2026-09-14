import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Cart, CartItem, MenuItem, SelectedModifier } from '@/types'

interface CartContextType {
  cart: Cart
  addItem: (item: MenuItem, quantity: number, modifiers: SelectedModifier[], notes: string) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  reorder: (items: CartItem[]) => void
}

const emptyCart: Cart = {
  items: [],
  subtotal: 0,
  tax: 0,
  discount: 0,
  total: 0,
  itemCount: 0,
}

function calculateCartTotals(items: CartItem[]): Cart {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0)
  const tax = subtotal * 0.15 // 15% VAT
  const total = subtotal + tax
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return {
    items,
    subtotal,
    tax,
    discount: 0,
    total,
    itemCount,
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => {
    const stored = localStorage.getItem('foodflow_cart')
    return stored ? JSON.parse(stored) : emptyCart
  })

  const addItem = useCallback((menuItem: MenuItem, quantity: number, modifiers: SelectedModifier[], notes: string) => {
    setCart(prev => {
      const modifiersPrice = modifiers.reduce((sum, mod) => 
        sum + mod.options.reduce((oSum, opt) => oSum + opt.price, 0), 0
      )
      const unitPrice = menuItem.price + modifiersPrice
      const totalPrice = unitPrice * quantity

      const newItem: CartItem = {
        id: `${menuItem.id}-${Date.now()}`,
        menuItemId: menuItem.id,
        name: menuItem.name,
        nameAr: menuItem.nameAr,
        image: menuItem.image,
        quantity,
        unitPrice,
        totalPrice,
        modifiers,
        notes,
        prepTime: menuItem.prepTime,
      }

      const newItems = [...prev.items, newItem]
      const newCart = calculateCartTotals(newItems)
      localStorage.setItem('foodflow_cart', JSON.stringify(newCart))
      return newCart
    })
  }, [])

  const removeItem = useCallback((itemId: string) => {
    setCart(prev => {
      const newItems = prev.items.filter(item => item.id !== itemId)
      const newCart = calculateCartTotals(newItems)
      localStorage.setItem('foodflow_cart', JSON.stringify(newCart))
      return newCart
    })
  }, [])

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }
    setCart(prev => {
      const newItems = prev.items.map(item =>
        item.id === itemId
          ? { ...item, quantity, totalPrice: item.unitPrice * quantity }
          : item
      )
      const newCart = calculateCartTotals(newItems)
      localStorage.setItem('foodflow_cart', JSON.stringify(newCart))
      return newCart
    })
  }, [removeItem])

  const clearCart = useCallback(() => {
    setCart(emptyCart)
    localStorage.removeItem('foodflow_cart')
  }, [])

  const reorder = useCallback((items: CartItem[]) => {
    const newItems = items.map(item => ({
      ...item,
      id: `${item.menuItemId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }))
    const newCart = calculateCartTotals(newItems)
    setCart(newCart)
    localStorage.setItem('foodflow_cart', JSON.stringify(newCart))
  }, [])

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, reorder }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
