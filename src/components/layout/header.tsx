
import Link from 'next/link';
import { MainNav } from './main-nav';
import { VelvetTableLogo } from './logo';
import { Button } from '@/components/ui/button';
import { Menu, User } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-20 items-center">
        <div className="flex items-center space-x-2 mr-6">
          <Link href="/" className="flex items-center space-x-2" aria-label="Velvet Table Homepage">
             <VelvetTableLogo className="h-8 w-8 text-accent" />
            <span className="font-headline text-2xl font-bold tracking-wide">
              Velvet Table
            </span>
          </Link>
        </div>
        <nav className="hidden md:flex flex-1 items-center justify-center" aria-label="Main Navigation">
          <MainNav />
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
           <Button asChild>
             <Link href="/reservations">Reserve a Table</Link>
           </Button>
            <div className="hidden md:flex">
                 <Button asChild variant="ghost" size="icon">
                    <Link href="/profile" aria-label="View user profile">
                        <User className="h-6 w-6" />
                        <span className="sr-only">Profile</span>
                    </Link>
                </Button>
            </div>
        </div>
        <div className="md:hidden ml-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                  <SheetTitle className="sr-only">Main Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-8">
                   <MainNav />
                   <div className="mt-6 border-t pt-6">
                        <Button asChild variant="ghost" className="w-full justify-start gap-2">
                            <Link href="/profile" aria-label="View user profile">
                                <User className="h-5 w-5" />
                                Profile
                            </Link>
                        </Button>
                   </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
