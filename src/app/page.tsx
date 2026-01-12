
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { menuData } from './menu/menu-data';
import { Testimonials } from '@/components/common/testimonials';
import { ChatFormLoader } from './ask-the-chef/chat-form-loader';

export default function Home() {
  const heroImage = PlaceHolderImages.get('hero');

  const topRatedDishes = menuData.filter(d => d.rating >= 4.9);
  const cannoli = menuData.find(d => d.id === 'ita-11');
  const ossoBuco = menuData.find(d => d.id === 'ita-14');

  let featuredDishes = topRatedDishes.filter(d => d.id !== 'ita-11' && d.id !== 'ita-14').slice(0, 1);
  if (cannoli) featuredDishes.push(cannoli);
  if (ossoBuco) featuredDishes.push(ossoBuco);
  
  featuredDishes.sort((a, b) => b.rating - a.rating);


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[80vh] flex items-center justify-center text-center bg-background text-white">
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
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
            Velvet Table
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-lg md:text-xl text-white/90">
            The art of fine dining, simplified. Effortlessly reserve your table and explore an exquisite menu, so you can focus on the moments that matter.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="text-lg font-bold">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg bg-transparent border-white text-white hover:bg-white hover:text-black">
              <Link href="/menu">Explore Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-lg">
                    <h2 className="font-headline text-4xl lg:text-5xl font-bold text-accent">Our Story</h2>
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
                <div className="space-y-8">
                  <Card className="bg-card border-primary/10">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl text-primary">The Art of Plating</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        Every dish is a canvas. Our chefs meticulously craft each plate, balancing color, texture, and form to create a feast for the eyes as well as the palate. This dedication to presentation is our way of showing respect for the ingredients and for you, our guest.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-primary/10">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl text-primary">From Farm to Table</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        We believe that great food begins with great ingredients. We partner with local farmers and artisans who share our passion for quality and sustainability. This commitment ensures that every bite is fresh, flavorful, and ethically sourced.
                      </p>
                    </CardContent>
                  </Card>
                </div>
            </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-16 lg:py-24 bg-card/30">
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
      <section className="py-16 lg:py-24 bg-background">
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
      <section id="ask-the-chef" className="py-16 lg:py-24 bg-card/30">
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
    </Card>
  );
}
