// This file is machine-generated - edit at your own risk!

'use client';
import {useCart} from '@/hooks/use-cart.tsx';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {ShoppingCart} from 'lucide-react';

export function CartIcon() {
  const {cartCount} = useCart();

  return (
    <Button asChild variant="ghost" size="icon">
      <Link href="/cart">
        <ShoppingCart className="h-6 w-6" />
        {cartCount > 0 && (
          <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {cartCount}
          </span>
        )}
        <span className="sr-only">View Cart</span>
      </Link>
    </Button>
  );
}
