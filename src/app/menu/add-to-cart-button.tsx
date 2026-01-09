// This file is machine-generated - edit at your own risk!

'use client';

import {useState} from 'react';
import {type Dish} from './menu-data';
import {useCart} from '@/hooks/use-cart.tsx';
import {Button} from '@/components/ui/button';
import {ShoppingCart, Check} from 'lucide-react';

export function AddToCartButton({dish}: {dish: Dish}) {
  const {addToCart} = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(dish);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <Button onClick={handleAddToCart} disabled={isAdded} variant="outline" size="sm">
      {isAdded ? (
        <Check className="mr-2 h-4 w-4" />
      ) : (
        <ShoppingCart className="mr-2 h-4 w-4" />
      )}
      {isAdded ? 'Added!' : 'Add'}
    </Button>
  );
}
