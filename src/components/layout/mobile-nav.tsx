
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, User } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { VelvetTableLogo } from './logo';
import { CartIcon } from './cart-icon';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const routes = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/reservations', label: 'Reservations' },
    { href: '/ask-the-chef', label: 'Ask the Chef' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/contact', label: 'Contact' },
    { href: '/rewards', label: 'Rewards' },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <div className="flex items-center">
           <Button asChild variant="ghost" size="icon">
              <Link href="/settings" aria-label="View user settings">
                <User className="h-6 w-6" />
                <span className="sr-only">Settings</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open main menu">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
        </div>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="sr-only">Main Menu</SheetTitle>
        </SheetHeader>
        <Link href="/" className="mb-8 flex items-center" onClick={() => setOpen(false)} aria-label="Velvet Table Homepage">
           <VelvetTableLogo className="h-8 w-8 mr-2" />
          <span className="font-headline text-xl font-bold">Velvet Table</span>
        </Link>
        <nav className="flex flex-col space-y-6" aria-label="Mobile main navigation">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              onClick={() => setOpen(false)}
              className={cn(
                'text-xl font-medium transition-colors hover:text-primary',
                pathname === route.href
                  ? 'text-primary'
                  : 'text-foreground'
              )}
            >
              {route.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
