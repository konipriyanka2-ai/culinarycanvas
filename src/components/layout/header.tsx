import Link from 'next/link';
import { MobileNav } from './mobile-nav';
import { MainNav } from './main-nav';
import { VelvetTableLogo } from './logo';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';
import { CartIcon } from './cart-icon';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-20 items-center">
        <div className="flex items-center space-x-2 mr-6">
          <Link href="/" className="flex items-center space-x-2" aria-label="Velvet Table Homepage">
             <VelvetTableLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold tracking-wide">
              Velvet Table
            </span>
          </Link>
        </div>
        <nav className="hidden md:flex flex-1 items-center justify-center" aria-label="Main Navigation">
          <MainNav />
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
           <CartIcon />
           <Button asChild className="hidden md:flex">
             <Link href="/reservations">Reserve a Table</Link>
           </Button>
           <Button asChild variant="ghost" size="icon">
              <Link href="/settings" aria-label="View user settings">
                <User className="h-6 w-6" />
                <span className="sr-only">Settings</span>
              </Link>
            </Button>
        </div>
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
