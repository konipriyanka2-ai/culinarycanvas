'use client';

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect
} from 'react';
import { type Dish } from '@/app/menu/menu-data';
import { useToast } from './use-toast';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'

export interface CartItem extends Dish {
  quantity: number;
}

interface CartState {
  cartItems: CartItem[];
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: () => number;
  cartTotal: () => number;
}

const useCartStore = create<CartState>()(
    persist(
      (set, get) => ({
        cartItems: [],
        addToCart: (dish) => {
          const { cartItems } = get();
          const existingItem = cartItems.find((item) => item.id === dish.id);
          if (existingItem) {
            const updatedItems = cartItems.map((item) =>
              item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            set({ cartItems: updatedItems });
          } else {
            set({ cartItems: [...cartItems, { ...dish, quantity: 1 }] });
          }
        },
        removeFromCart: (dishId) => {
          set({ cartItems: get().cartItems.filter((item) => item.id !== dishId) });
        },
        updateQuantity: (dishId, quantity) => {
          if (quantity <= 0) {
            get().removeFromCart(dishId);
          } else {
            set({
              cartItems: get().cartItems.map((item) =>
                item.id === dishId ? { ...item, quantity } : item
              ),
            });
          }
        },
        clearCart: () => set({ cartItems: [] }),
        cartCount: () => {
          return get().cartItems.reduce((acc, item) => acc + item.quantity, 0);
        },
        cartTotal: () => {
          return get().cartItems.reduce(
            (acc, item) => acc + parseFloat(item.price) * item.quantity,
            0
          );
        },
      }),
      {
        name: 'cart-storage',
        storage: createJSONStorage(() => localStorage),
      }
    )
);

// We create a hook that returns state and actions, but also shows toasts.
// This separates the UI concern (toasts) from the state logic.
export function useCart() {
    const { toast } = useToast();
    const {
        cartItems,
        addToCart: zustandAddToCart,
        ...rest
    } = useCartStore();

    // Zustand's persist middleware might not be ready on initial render.
    // We can use a simple effect to wait for hydration.
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => {
        setHydrated(true);
    }, []);

    const cartCount = useCartStore(state => state.cartCount());
    const cartTotal = useCartStore(state => state.cartTotal());

    const addToCart = (dish: Dish) => {
        zustandAddToCart(dish);
        toast({
            title: 'Added to cart',
            description: `${dish.name} has been added to your cart.`,
        });
    };
    
    // Return an empty state during server-side rendering or before hydration
    if (!hydrated) {
        return {
            cartItems: [],
            addToCart,
            removeFromCart: () => {},
            updateQuantity: () => {},
            clearCart: () => {},
            cartCount: 0,
            cartTotal: 0,
        };
    }

    return { cartItems, addToCart, ...rest, cartCount, cartTotal };
}

// A provider is no longer strictly necessary if we use zustand directly,
// but it can be good practice if we want to provide other cart-related values
// or if we switch state management later.
export function CartProvider({ children }: { children: ReactNode }) {
  // The store is already globally available via the hook.
  return <>{children}</>;
}
