'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StarRating } from './star-rating';

const testimonials = [
  {
    name: 'Alexandra Chen',
    avatar: 'AC',
    rating: 5,
    quote: "An absolute masterpiece of a dining experience. The Canvas Carbonara was divine, and the service was impeccable. It felt like dining inside a work of art. Can't wait to return!",
  },
  {
    name: 'Benjamin Carter',
    avatar: 'BC',
    rating: 5,
    quote: "Velvet Table exceeded all expectations. The Gilded Steak was cooked to perfection, and the Smoked Old Fashioned was the best I've ever had. A truly unforgettable evening.",
  },
  {
    name: 'Chloe Rodriguez',
    avatar: 'CR',
    rating: 4,
    quote: 'The ambiance is stunning and the food is delicious. I loved the Renaissance Risotto. My only wish is that the dessert menu had more chocolate options, but the Abstract Tiramisu was a creative touch.',
  },
   {
    name: 'David Lee',
    avatar: 'DL',
    rating: 5,
    quote: "The 'Ask the Chef' AI is brilliant! I used it to find the perfect vegetarian dish, and it recommended the Palak Paneer. It was phenomenal. Innovative, delicious, and a fantastic experience overall.",
  },
];

export function Testimonials() {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full max-w-4xl mx-auto"
      aria-label="Guest testimonials"
    >
      <CarouselContent>
        {testimonials.map((testimonial, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1 h-full">
              <Card className="h-full flex flex-col bg-card border-primary/10">
                <CardContent className="flex flex-col items-center text-center justify-center p-6 space-y-4 flex-grow">
                   <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${testimonial.name}`} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                     <h4 className="text-lg font-semibold">{testimonial.name}</h4>
                     <StarRating rating={testimonial.rating} className="justify-center"/>
                  </div>
                  <blockquote className="text-sm text-muted-foreground italic">
                    "{testimonial.quote}"
                  </blockquote>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
