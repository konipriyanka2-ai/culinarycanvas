'use client';

import { useState } from 'react';
import Image from 'next/image';
import { menuData, type Dish } from './menu-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StarRating } from '@/components/common/star-rating';
import { AddToCartButton } from './add-to-cart-button';
import { cn } from '@/lib/utils';
import { Award, Pencil, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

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
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">A World of Flavor</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore culinary creations from around the globe, crafted with passion and artistry.
        </p>
      </div>

      <Tabs defaultValue="Italian" className="w-full">
        <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-sm py-4 -mt-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 h-auto">
            {cuisines.map((cuisine) => (
              <TabsTrigger key={cuisine} value={cuisine}>{cuisine}</TabsTrigger>
            ))}
          </TabsList>
        </div>
        
        {cuisines.map((cuisine) => {
          const dishes = menuData.filter((dish) => {
            if (dish.cuisine !== cuisine) return false;
            if (!searchQuery) return true;
            const lowerCaseQuery = searchQuery.toLowerCase();
            return (
              dish.name.toLowerCase().includes(lowerCaseQuery) ||
              dish.description.toLowerCase().includes(lowerCaseQuery) ||
              dish.category.toLowerCase().includes(lowerCaseQuery)
            );
          });

          const vegDishes = dishes.filter(d => d.diet === 'Veg');
          const nonVegDishes = dishes.filter(d => d.diet === 'Non-Veg');
          
          if (dishes.length === 0 && searchQuery) {
            return (
              <TabsContent key={cuisine} value={cuisine} className="mt-8 text-center py-16">
                <p className="text-muted-foreground text-lg">No dishes found for "{searchQuery}" in {cuisine} cuisine.</p>
              </TabsContent>
            )
          }

          return (
            <TabsContent key={cuisine} value={cuisine} className="mt-8">
              <CuisineMenu
                cuisineName={cuisine}
                allDishes={dishes}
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

function CuisineMenu({ cuisineName, allDishes, vegDishes, nonVegDishes }: { cuisineName: string, allDishes: Dish[], vegDishes: Dish[], nonVegDishes: Dish[] }) {
  const [activeTab, setActiveTab] = useState('all');

  const getTabDishes = () => {
    switch (activeTab) {
      case 'veg':
        return vegDishes;
      case 'non-veg':
        return nonVegDishes;
      default:
        return allDishes.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  const dishesToShow = getTabDishes();

  return (
    <div>
       <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm bg-card p-1">
            <button
              onClick={() => setActiveTab('all')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'all' ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted/50"
              )}
            >
              All ({allDishes.length})
            </button>
            <button
              onClick={() => setActiveTab('veg')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors mx-1",
                activeTab === 'veg' ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted/50"
              )}
            >
              Veg ({vegDishes.length})
            </button>
            <button
              onClick={() => setActiveTab('non-veg')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'non-veg' ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted/50"
              )}
            >
              Non-Veg ({nonVegDishes.length})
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
  const isChefChoice = dish.rating >= 4.9;

  return (
    <Card className="flex flex-col text-left overflow-hidden h-full transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
      {image && (
        <div className="aspect-video relative group/dish-image">
          <Image
            src={image.imageUrl}
            alt={dish.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={image.imageHint}
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/dish-image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button variant="secondary" size="sm">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Image
            </Button>
          </div>
           <div className="absolute top-2 right-2 flex flex-col items-end gap-2 group-hover/dish-image:opacity-0 transition-opacity">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full text-white ${dish.diet === 'Veg' ? 'bg-green-600' : 'bg-red-600'}`}>{dish.diet}</span>
            {isChefChoice && (
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full text-primary-foreground bg-primary">
                <Award className="h-3 w-3"/>
                Chef's Choice
              </span>
            )}
           </div>
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
        <div className="flex items-center gap-2 pt-1">
          <StarRating rating={dish.rating} className="text-primary" />
          <span className="text-xs text-muted-foreground">({dish.reviews} reviews)</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{dish.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <p className="font-semibold text-xl text-primary">${dish.price}</p>
        <AddToCartButton dish={dish} />
      </CardFooter>
    </Card>
  );
}
