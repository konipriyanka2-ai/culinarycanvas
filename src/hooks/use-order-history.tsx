'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { type CartItem } from './use-cart';

export interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
}

interface OrderHistoryContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearHistory: () => void;
}

const OrderHistoryContext = createContext<OrderHistoryContextType | undefined>(undefined);

export function OrderHistoryProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const storedOrders = localStorage.getItem('orderHistory');
      if (storedOrders) {
        const parsedOrders: Order[] = JSON.parse(storedOrders).map((order: any) => ({
          ...order,
          date: new Date(order.date), // Re-hydrate date objects
        }));
        setOrders(parsedOrders);
      }
    } catch (error) {
      console.error("Failed to load order history from localStorage", error);
    }
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prevOrders) => {
      const newOrders = [order, ...prevOrders];
      try {
        localStorage.setItem('orderHistory', JSON.stringify(newOrders));
      } catch (error) {
         console.error("Failed to save order history to localStorage", error);
      }
      return newOrders;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setOrders([]);
    try {
      localStorage.removeItem('orderHistory');
    } catch (error) {
      console.error("Failed to clear order history from localStorage", error);
    }
  }, []);

  const contextValue: OrderHistoryContextType = {
    orders,
    addOrder,
    clearHistory,
  };

  return (
    <OrderHistoryContext.Provider value={contextValue}>
      {children}
    </OrderHistoryContext.Provider>
  );
}

export function useOrderHistory() {
  const context = useContext(OrderHistoryContext);
  if (context === undefined) {
    throw new Error('useOrderHistory must be used within an OrderHistoryProvider');
  }
  return context;
}
