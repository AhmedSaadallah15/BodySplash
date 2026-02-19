import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem } from '../types';
import { cartApi } from '../services/mockApi';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: CartItem[];
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string, quantity?: number) => Promise<void>;
  deleteFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useAuth();

  const refreshCart = async () => {
    if (user) {
      const cartItems = await cartApi.getCart(user.id);
      setCart(cartItems);
    } else {
      setCart([]);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [user]);

  const addToCart = async (productId: string, quantity: number = 1) => {
    if (!user) {
      throw new Error('Please login to add items to cart');
    }
    const updatedCart = await cartApi.addToCart(user.id, productId, quantity);
    setCart(updatedCart);
  };

  const removeFromCart = async (productId: string, quantity: number = 1) => {
    if (!user) return;
    const updatedCart = await cartApi.removeFromCart(user.id, productId, quantity);
    setCart(updatedCart);
  };

  const deleteFromCart = async (productId: string) => {
    if (!user) return;
    const updatedCart = await cartApi.deleteFromCart(user.id, productId);
    setCart(updatedCart);
  };

  const clearCart = async () => {
    if (!user) return;
    await cartApi.clearCart(user.id);
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      deleteFromCart, 
      clearCart, 
      getCartTotal, 
      getCartItemsCount,
      refreshCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
