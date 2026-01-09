import Image from 'next/image';
import { menuData, type Dish } from './menu-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StarRating } from '@/components/common/star-rating';
import { AddToCartButton } from './add-to-cart-button';

export default function MenuPage() {
  const categories: Dish['category'][] = ['Appetizers', 'Mains', 'Desserts', 'Drinks'];

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">Our Menu</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A curated collection of culinary creations, crafted with passion and artistry.
        </p>
      </div>

      <Tabs defaultValue="Mains" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto md:h-10 mb-8">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        
        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuData.filter((dish) => dish.category === category).map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function DishCard({ dish }: { dish: Dish }) {
  const image = PlaceHolderImages.find((img) => img.id === dish.imageId);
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
