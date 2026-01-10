
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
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

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const routes = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/reservations', label: 'Reservations' },
    { href: '/rewards', label: 'Rewards' },
    { href: '/history', label: 'History' },
    { href: '/ask-the-chef', label: 'Ask the Chef' },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="sr-only">Main Menu</SheetTitle>
        </SheetHeader>
        <Link href="/" className="mb-8 flex items-center" onClick={() => setOpen(false)}>
           <VelvetTableLogo className="h-8 w-8 mr-2" />
          <span className="font-headline text-xl font-bold">Velvet Table</span>
        </Link>
        <nav className="flex flex-col space-y-6">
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

    