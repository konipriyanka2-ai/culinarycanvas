
'use client';

import Link from 'next/link';
import { menuData } from '@/app/menu/menu-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, HeartOff, ShoppingCart } from 'lucide-react';
import { AddToCartButton } from '../menu/add-to-cart-button';
import { useState } from 'react';

// Placeholder: In a real app, this would come from user data
const initialWishlistIds = ['ita-2', 'jpn-2', 'mex-3', 'fra-1'];

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState(() => menuData.filter(dish => initialWishlistIds.includes(dish.id)));

    const handleRemoveFromWishlist = (dishId: string) => {
        setWishlistItems(prevItems => prevItems.filter(item => item.id !== dishId));
    };

    if (wishlistItems.length === 0) {
        return (
          <div className="container mx-auto px-4 py-16 lg:py-24 text-center">
            <HeartOff className="mx-auto h-24 w-24 text-muted-foreground" />
            <h1 className="mt-8 font-headline text-4xl md:text-5xl font-bold">Your Wishlist is Empty</h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
              Explore our menu and add your favorite dishes to your wishlist.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/menu">Explore the Menu</Link>
            </Button>
          </div>
        );
      }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">My Wishlist</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your saved culinary desires, waiting to be savored.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {wishlistItems.map((dish) => (
          <Card key={dish.id} className="flex flex-col text-left overflow-hidden h-full transition-all duration-300 shadow-md hover:shadow-primary/10 hover:shadow-xl hover:-translate-y-2 bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{dish.description}</p>
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <p className="font-semibold text-xl text-primary">${dish.price}</p>
              <div className="flex gap-2">
                 <AddToCartButton dish={dish} />
                 <Button variant="ghost" size="icon" onClick={() => handleRemoveFromWishlist(dish.id)} title="Remove from wishlist">
                    <Heart className="h-5 w-5 text-destructive fill-destructive" />
                 </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
