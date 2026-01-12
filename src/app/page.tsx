import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { menuData } from './menu/menu-data';
import { Testimonials } from '@/components/common/testimonials';
import { ChatFormLoader } from './ask-the-chef/chat-form-loader';
import { Utensils, Calendar, ChefHat } from 'lucide-react';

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
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight drop-shadow-lg">
            Velvet Table
          </h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-stone-200 drop-shadow-md">
            The art of fine dining, simplified. Effortlessly reserve your table and explore an exquisite menu, so you can focus on the moments that matter.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="text-lg font-bold bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg bg-transparent text-white border-white hover:bg-white hover:text-black">
              <Link href="/menu">Explore Menu</Link>
            </Button>
          </div>
        </div>
      </section>
      
       {/* How it works Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl lg:text-5xl font-bold mb-4">An Unforgettable Experience</h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">Three simple steps to culinary delight.</p>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <Card className="bg-card border-primary/20">
                    <CardHeader className="flex-row items-center gap-4">
                        <Utensils className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl">1. Explore the Menu</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Discover a world of flavors with our diverse, artistically-crafted dishes from global cuisines.</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-primary/20">
                    <CardHeader className="flex-row items-center gap-4">
                        <Calendar className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl">2. Reserve a Table</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Book your experience in seconds with our simple and elegant reservation form.</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-primary/20">
                     <CardHeader className="flex-row items-center gap-4">
                        <ChefHat className="w-10 h-10 text-accent" />
                        <CardTitle className="font-headline text-2xl">3. Savor the Moment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Join us for an unforgettable dining experience where every detail is taken care of.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about" className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl lg:text-5xl font-bold text-accent">Our Story</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1 space-y-6 text-lg">
                    <p className="text-muted-foreground">
                        Velvet Table was born from a simple idea: fine dining should be an experience, not a challenge. We blend culinary artistry with seamless technology to create a space where every meal is a celebration.
                    </p>
                    <p className="text-muted-foreground">
                        Our chefs source the freshest local ingredients to craft dishes that are both innovative and timeless. We believe in the power of food to connect people and create lasting memories.
                    </p>
                    <Button asChild variant="link" className="text-lg text-accent p-0 h-auto">
                        <Link href="/contact#meet-the-team">Meet the Team <span aria-hidden="true" className="ml-1">→</span></Link>
                    </Button>
                </div>
                <div className="order-1 lg:order-2 grid grid-cols-2 gap-4 h-96">
                    {storyImage1 && (
                        <Image src={storyImage1.imageUrl} alt={storyImage1.description} width={400} height={500} className="rounded-lg shadow-lg object-cover w-full h-full col-span-1" data-ai-hint={storyImage1.imageHint}/>
                    )}
                     {storyImage2 && (
                        <Image src={storyImage2.imageUrl} alt={storyImage2.description} width={400} height={500} className="rounded-lg shadow-lg object-cover w-full h-full col-span-1 self-end" data-ai-hint={storyImage2.imageHint}/>
                    )}
                </div>
            </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-16 lg:py-24 bg-background">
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
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
           <div className="text-center mb-12">
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-accent">
              From Our Guests
            </h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              Hear what our patrons are saying about their Velvet Table experience.
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

       {/* Ask the Chef Section */}
      <section id="ask-the-chef" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl lg:text-5xl font-bold">
              Ask the Chef
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a question about our menu? Wondering about the perfect wine
              pairing or our vegetarian options? Our AI assistant, Chef Velvet, is
              here to help!
            </p>
          </div>
          <ChatFormLoader />
        </div>
      </section>
    </div>
  );
}

function DishCard({ dish }: { dish: any }) {
  const dishImage = PlaceHolderImages.get(dish.imageId);
  return (
    <Card className="text-left overflow-hidden transition-all duration-300 shadow-md hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-2 flex flex-col bg-card border-primary/10">
      {dishImage && (
        <div className="aspect-video relative">
          <Image 
            src={dishImage.imageUrl} 
            alt={dish.name}
            fill
            className="object-cover"
            data-ai-hint={dishImage.imageHint}
           />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{dish.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{dish.description}</p>
      </CardContent>
      <CardFooter>
        <p className="font-semibold text-lg text-accent">${dish.price}</p>
      </CardFooter>
    </Card>
  );
}
