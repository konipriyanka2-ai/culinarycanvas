import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Ticket, Gift, Percent } from 'lucide-react';

const offers = [
  {
    icon: <Percent className="h-8 w-8 text-primary" />,
    title: '20% Off Your Next Visit',
    description: 'Enjoy a 20% discount on your entire bill. Valid for your next dine-in experience.',
    code: 'VELVET20',
  },
  {
    icon: <Gift className="h-8 w-8 text-primary" />,
    title: 'Free Dessert on Us',
    description: 'Get a free dessert of your choice when you spend $50 or more.',
    code: 'SWEETGIFT',
  },
  {
    icon: <Ticket className="h-8 w-8 text-primary" />,
    title: '$10 Cashback on Orders over $100',
    description: 'Receive $10 cashback when your order total exceeds $100. Applied automatically at checkout.',
    code: 'CASHBACK10',
  },
];

export default function OffersPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Special Offers
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Exclusive deals and promotions to make your experience at Velvet Table even more memorable.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {offers.map((offer, index) => (
          <Card key={index} className="flex flex-col text-center items-center shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
            <CardHeader className="items-center">
              {offer.icon}
              <CardTitle className="font-headline text-2xl mt-4">{offer.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{offer.description}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0">
              <div className="border-2 border-dashed border-primary/50 rounded-lg p-3 inline-block">
                <span className="text-lg font-bold tracking-widest text-primary">{offer.code}</span>
              </div>
              <Button className="w-full mt-4">Claim Offer</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
