'use client';

import { useOrderHistory } from '@/hooks/use-order-history';
import { useCart } from '@/hooks/use-cart';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { History, ShoppingCart, Repeat } from 'lucide-react';
import { format } from 'date-fns';

export default function HistoryPage() {
  const { orders, clearHistory } = useOrderHistory();
  const { addToCart } = useCart();

  const handleOrderAgain = (item: any) => {
    addToCart({ ...item, id: item.id.split('-')[0] + '-' + item.id.split('-')[1]}); // Ensure original dish ID is used
  };

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 lg:py-24 text-center">
        <History className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 font-headline text-4xl md:text-5xl font-bold">
          No Order History
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
          You haven't placed any orders yet. Your past orders will appear here.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/menu">Start an Order</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="flex justify-between items-center mb-12">
        <div className="text-left">
            <h1 className="font-headline text-5xl md:text-6xl font-bold">
            Order History
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Review your past orders and quickly re-order your favorites.
            </p>
        </div>
        <Button variant="outline" onClick={clearHistory}>Clear History</Button>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4">
        {orders.map((order) => (
          <AccordionItem value={order.id} key={order.id}>
            <AccordionTrigger>
              <div className="flex justify-between w-full pr-4">
                <div>
                  <p className="font-semibold text-lg">
                    Order from {format(new Date(order.date), 'PPP p')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} items · Total: ${order.total.toFixed(2)}
                  </p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-4">
                {order.items.map((item) => {
                  const image = PlaceHolderImages.get(item.imageId);
                  return (
                    <Card key={item.id} className="flex items-center p-4">
                      {image && (
                        <div className="relative w-20 h-20 rounded-md overflow-hidden mr-4">
                          <Image
                            src={image.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                      )}
                      <div className="flex-grow">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          ${item.price} x {item.quantity}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOrderAgain(item)}
                      >
                        <Repeat className="mr-2 h-4 w-4" />
                        Order Again
                      </Button>
                    </Card>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}