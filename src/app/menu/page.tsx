
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { menuData, type Dish } from './menu-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StarRating } from '@/components/common/star-rating';
import { AddToCartButton } from './add-to-cart-button';
import { cn } from '@/lib/utils';

export default function MenuPage() {
  const cuisines: Dish['cuisine'][] = [
    'Italian',
    'Japanese',
    'Indian',
    'Mexican',
    'American',
    'Thai',
    'French',
    'Chinese',
  ];

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">A World of Flavor</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore culinary creations from around the globe, crafted with passion and artistry.
        </p>
      </div>

      <Tabs defaultValue="Italian" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 h-auto mb-8">
          {cuisines.map((cuisine) => (
            <TabsTrigger key={cuisine} value={cuisine}>{cuisine}</TabsTrigger>
          ))}
        </TabsList>
        
        {cuisines.map((cuisine) => {
          const dishes = menuData.filter((dish) => dish.cuisine === cuisine);
          const vegDishes = dishes.filter(d => d.diet === 'Veg');
          const nonVegDishes = dishes.filter(d => d.diet === 'Non-Veg');

          return (
            <TabsContent key={cuisine} value={cuisine}>
              <CuisineMenu
                cuisineName={cuisine}
                vegDishes={vegDishes}
                nonVegDishes={nonVegDishes}
              />
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  );
}

function CuisineMenu({ cuisineName, vegDishes, nonVegDishes }: { cuisineName: string, vegDishes: Dish[], nonVegDishes: Dish[] }) {
  const [activeTab, setActiveTab] = useState('all');

  const allDishes = [...vegDishes, ...nonVegDishes];
  
  const getTabDishes = () => {
    switch (activeTab) {
      case 'veg':
        return vegDishes;
      case 'non-veg':
        return nonVegDishes;
      default:
        return allDishes;
    }
  }

  const dishesToShow = getTabDishes();

  return (
    <div>
       <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm bg-muted p-1">
            <button
              onClick={() => setActiveTab('all')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-l-md transition-colors",
                activeTab === 'all' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('veg')}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors",
                activeTab === 'veg' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              Veg
            </button>
            <button
              onClick={() => setActiveTab('non-veg')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-r-md transition-colors",
                activeTab === 'non-veg' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              Non-Veg
            </button>
          </div>
        </div>
      {dishesToShow.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {dishesToShow.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No dishes available in this category.</p>
        </div>
      )}
    </div>
  );
}


function DishCard({ dish }: { dish: Dish }) {
  const image = PlaceHolderImages.get(dish.imageId);
  return (
    <Card className="flex flex-col text-left overflow-hidden h-full border-2 border-transparent hover:border-primary transition-all duration-300 shadow-md hover:shadow-xl">
      {image && (
        <div className="aspect-video relative">
          <Image
            src={image.imageUrl}
            alt={dish.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={image.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
        <div className="flex items-center gap-2 pt-1">
          <StarRating rating={dish.rating} />
          <span className="text-xs text-muted-foreground">({dish.reviews} reviews)</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{dish.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <p className="font-semibold text-xl text-primary">${dish.price}</p>
        <AddToCartButton dish={dish} />
      </CardFooter>
    </Card>
  );
}
