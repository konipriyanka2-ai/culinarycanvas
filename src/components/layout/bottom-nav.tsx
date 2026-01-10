'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, Sparkles, BookMarked, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart';

export function BottomNav() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const routes = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/menu', label: 'Menu', icon: UtensilsCrossed },
    { href: '/reservations', label: 'Book', icon: BookMarked },
    { href: '/cart', label: 'Cart', icon: ShoppingCart, badge: cartCount > 0 ? cartCount : null },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 z-50 w-full h-20 bg-card border-t border-border">
      <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
        {routes.map((route) => {
          const Icon = route.icon;
          const isActive = (pathname === '/' && route.href === '/') || (pathname !== '/' && route.href !== '/' && pathname.startsWith(route.href));
          return (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                'inline-flex flex-col items-center justify-center px-5 hover:bg-muted/50 group',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <div className="relative">
                <Icon className="w-6 h-6 mb-1 transition-transform duration-200 group-hover:scale-110" />
                {route.badge != null && (
                  <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {route.badge}
                  </span>
                )}
              </div>
              <span className="text-xs">{route.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
