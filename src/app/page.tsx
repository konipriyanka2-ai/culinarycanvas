
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { menuData } from './menu/menu-data';
import { Testimonials } from '@/components/common/testimonials';

export default function Home() {
  const heroImage = PlaceHolderImages.get('hero');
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
            The problem: finding and booking a fine-dining experience should be as elegant as the meal itself.
            <br /> 
            Velvet Table simplifies restaurant reservations and menu discovery, so you can focus on the moments that matter.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg" className="text-lg font-bold">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg bg-transparent text-white border-white hover:bg-white hover:text-black">
              <Link href="/menu">Explore Menu</Link>
            </Button>
          </div>
        </div>
      </section>

       {/* Project Overview Section */}
       <section id="about" className="py-16 lg:py-24 bg-card/50">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="text-center mb-12">
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary">
              About This Project
            </h2>
          </div>
          <div className="space-y-8 text-lg text-muted-foreground">
              <Card>
                  <CardHeader>
                      <CardTitle>The Problem</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p>Fine-dining restaurant websites are often outdated, difficult to navigate on mobile, and lack efficient reservation systems. This project set out to solve that by creating a modern, mobile-first web app for "Velvet Table," focusing on a seamless user experience from menu discovery to booking.</p>
                  </CardContent>
              </Card>
               <Card>
                  <CardHeader>
                      <CardTitle>Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <ul className="list-disc list-inside space-y-2">
                        <li><strong>Mobile-First Responsive Design:</strong> Looks and works great on any device.</li>
                        <li><strong>Interactive Reservation Form:</strong> A user-friendly form with clear validation and a confirmation modal.</li>
                        <li><strong>Menu Exploration:</strong> An elegant, filterable menu to showcase the restaurant's offerings.</li>
                        <li><strong>Consistent UI/UX:</strong> A unified design system for a professional and intuitive user experience.</li>
                      </ul>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader>
                      <CardTitle>What I Learned</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Building this project was a valuable exercise in front-end best practices. I focused on creating a clear, single-purpose user flow for reservations, which taught me the importance of prioritizing the primary call-to-action. Implementing a mobile-first design from the ground up, rather than adapting a desktop site, resulted in a much cleaner and more performant mobile experience. Finally, adding accessibility features like ARIA labels and ensuring keyboard navigation reinforced the importance of building for every user.</p>
                  </CardContent>
              </Card>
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
      <section className="py-16 lg:py-24 bg-card/50">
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
        </div>
      </section>
    </div>
  );
}

function DishCard({ dish }: { dish: any }) {
  const dishImage = PlaceHolderImages.get(dish.imageId);
  return (
    <Card className="text-left overflow-hidden transition-all duration-300 shadow-md hover:shadow-primary/10 hover:shadow-xl hover:-translate-y-2 flex flex-col bg-card">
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
        <p className="font-semibold text-lg text-primary">${dish.price}</p>
      </CardFooter>
    </Card>
  );
}
