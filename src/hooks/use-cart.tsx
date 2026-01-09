'use client';

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from 'react';
import { type Dish } from '@/app/menu/menu-data';
import { useToast } from './use-toast';

export interface CartItem extends Dish {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = useCallback(
    (dish: Dish) => {
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === dish.id);
        if (existingItem) {
          return prevItems.map((item) =>
            item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prevItems, { ...dish, quantity: 1 }];
      });
      toast({
        title: 'Added to cart',
        description: `${dish.name} has been added to your cart.`,
      });
    },
    [toast]
  );

  const removeFromCart = useCallback((dishId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== dishId));
  }, []);

  const updateQuantity = useCallback(
    (dishId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(dishId);
      } else {
        setCartItems((prevItems) =>
          prevItems.map((item) =>
            item.id === dishId ? { ...item, quantity } : item
          )
        );
      }
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (acc, item) => acc + parseFloat(item.price) * item.quantity,
    0
  );

  const cartContextValue: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
