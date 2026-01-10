import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { menuData, type Dish } from './menu/menu-data';
import { StarRating } from '@/components/common/star-rating';
import { ArrowRight, Award, Pencil } from 'lucide-react';
import { FeedbackForm } from '@/components/common/feedback-form';
import { Testimonials } from '@/components/common/testimonials';

export default function Home() {
  const heroImage = PlaceHolderImages.get('hero');
  const storyImage1 = PlaceHolderImages.get('story-1');
  const storyImage2 = PlaceHolderImages.get('story-2');
  const featuredDishes = menuData.filter(d => d.rating >= 4.9).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-end text-center text-white pb-20 md:pb-32 p-4">
          <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight drop-shadow-lg">
            Velvet Table
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-stone-200 drop-shadow-md">
            Where every dish is a masterpiece and every meal is an experience.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg" className="text-primary-foreground text-base font-bold">
              <Link href="/reservations">Reserve a Table</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-4">
              <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary">
                Our Philosophy
              </h2>
              <p className="text-muted-foreground text-lg">
                At Velvet Table, we believe that food is an art form. Our
                journey began with a simple vision: to transform the finest
                ingredients into edible masterpieces. We source globally, cook
                with passion, and present each dish with creative flair.
              </p>
              <p className="text-muted-foreground">
                Our restaurant is more than just a place to eat; it’s a space
                to create memories, celebrate moments, and indulge in the
                artistry of flavor from around the world.
              </p>
            </div>
            {storyImage1 && (
              <div className="rounded-lg overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-105">
                <Image
                  src={storyImage1.imageUrl}
                  alt={storyImage1.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint={storyImage1.imageHint}
                />
              </div>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mt-16 lg:mt-24">
            {storyImage2 && (
              <div className="rounded-lg overflow-hidden shadow-2xl md:order-2 transition-transform duration-300 hover:scale-105">
                <Image
                  src={storyImage2.imageUrl}
                  alt={storyImage2.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint={storyImage2.imageHint}
                />
              </div>
            )}
            <div className="space-y-4 md:order-1">
              <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary">
                Taste the World
              </h2>
              <p className="text-muted-foreground text-lg">
                From Italian pasta to Japanese ramen, every ingredient is chosen 
                with purpose. Our chefs, true artists in their own right, blend 
                traditional techniques with modern innovation to create flavors 
                that are both familiar and surprising.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Menu Section */}
      <section className="py-16 lg:py-24 bg-card/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl lg:text-5xl font-bold mb-4">
            Chef's Recommendations
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">A curated selection of our most celebrated dishes, each telling a story of its origin.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
          <Button asChild size="lg" className="mt-12 text-base font-bold">
            <Link href="/menu">Explore Full Menu <ArrowRight className="ml-2 h-5 w-5"/></Link>
          </Button>
        </div>
      </section>

      {/* Testimonials & Feedback Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
           <div className="text-center mb-12">
            <h2 className="font-headline text-4xl lg:text-5xl font-bold">
              From Our Guests
            </h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              Hear what our patrons are saying about their Velvet Table experience.
            </p>
          </div>
          <Testimonials />
          <div className="max-w-2xl mx-auto mt-16">
            <h3 className="font-headline text-3xl font-bold text-center mb-8">Share Your Experience</h3>
            <FeedbackForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function DishCard({ dish }: { dish: Dish }) {
  const image = PlaceHolderImages.get(dish.imageId);
  const isChefChoice = dish.rating >= 4.9;
  return (
    <Card className="text-left overflow-hidden transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
      {image && (
        <div className="aspect-video relative group/dish-image">
          <Image
            src={image.imageUrl}
            alt={dish.name}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/dish-image:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button variant="secondary" size="sm">
                <Pencil className="mr-2 h-4 w-4" />
                Edit Image
            </Button>
          </div>
           {isChefChoice && (
              <div className="absolute top-2 left-2 flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full text-primary-foreground bg-primary group-hover/dish-image:opacity-0 transition-opacity">
                <Award className="h-3 w-3"/>
                Chef's Choice
              </div>
            )}
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
         <div className="flex items-center gap-2 pt-1">
          <StarRating rating={dish.rating} className="text-primary"/>
          <span className="text-xs text-muted-foreground">({dish.reviews} reviews)</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{dish.description}</p>
      </CardContent>
      <CardFooter>
        <p className="font-semibold text-lg text-primary">${dish.price}</p>
      </CardFooter>
    </Card>
  );
}
