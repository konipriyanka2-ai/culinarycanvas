'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, CalendarCheck, MessageSquareQuote, Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();
  const routes = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/menu', label: 'Menu', icon: UtensilsCrossed },
    { href: '/#ask-the-chef', label: 'Ask AI', icon: Bot },
    { href: '/settings', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 z-50 w-full h-20 bg-card border-t border-border" aria-label="Mobile Navigation">
      <div className="grid h-full max-w-lg grid-cols-4 mx-auto font-medium">
        {routes.map((route) => {
          const Icon = route.icon;
          const isActive = (pathname === '/' && route.href === '/') || (pathname.startsWith('/#') && route.href.startsWith('/#')) || (pathname !== '/' && !pathname.startsWith('/#') && route.href !== '/' && !route.href.startsWith('/#') && pathname.startsWith(route.href));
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
              </div>
              <span className="text-xs">{route.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
