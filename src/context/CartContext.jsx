import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext()

const initial = {
  items: JSON.parse(localStorage.getItem('efood_cart_v1') || '[]')
}

function reducer(state, action){
  switch(action.type){
    case 'ADD':
      {
        const exists = state.items.find(i => i.id === action.payload.id)
        let items
        if(exists){
          items = state.items.map(i => i.id === action.payload.id ? {...i, qty: i.qty + (action.payload.qty || 1)} : i)
        } else {
          items = [...state.items, {...action.payload, qty: action.payload.qty || 1}]
        }
        return { ...state, items }
      }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'CLEAR':
      return { ...state, items: [] }
    case 'SET':
      return { ...state, items: action.payload }
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    localStorage.setItem('efood_cart_v1', JSON.stringify(state.items))
  }, [state.items])

  const total = useMemo(() => {
    return state.items.reduce((sum, i) => sum + i.price * i.qty, 0)
  }, [state.items])

  const value = useMemo(() => ({
    items: state.items,
    add: (item) => dispatch({ type: 'ADD', payload: item }),
    remove: (id) => dispatch({ type: 'REMOVE', payload: id }),
    clear: () => dispatch({ type: 'CLEAR' }),
    set: (items) => dispatch({ type: 'SET', payload: items }),
    total
  }), [state.items, total])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)