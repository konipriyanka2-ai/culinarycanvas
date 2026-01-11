'use client';
import { useCart } from '@/hooks/use-cart';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Trash2, ShoppingCart, CreditCard, Smartphone, Truck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useOrderHistory } from '@/hooks/use-order-history';

export default function CartPage() {
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { addOrder } = useOrderHistory();
  const { toast } = useToast();

  const handleCheckout = () => {
    // In a real app, this would process payment.
    // For now, we add the order to history and clear the cart.
    addOrder({
      id: new Date().toISOString(),
      date: new Date(),
      items: cartItems,
      total: cartTotal * 1.1,
    });

    toast({
      title: 'Order Placed (Simulation)!',
      description: 'Your order has been added to your history.',
    });
    
    // Clear the cart after "checkout"
    clearCart();
  };

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-16 lg:py-24 text-center">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 font-headline text-4xl md:text-5xl font-bold">Your Cart is Empty</h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
          Looks like you haven't added any masterpieces to your cart yet.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/menu">Explore the Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">Your Culinary Cart</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Review your order before proceeding to checkout.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => {
            return (
              <Card key={item.id} className="flex items-center p-4">
                <div className="flex-grow">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">${item.price}</p>
                  <div className="flex items-center mt-2">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                      className="w-20 h-9"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between h-full ml-4">
                   <p className="font-bold text-lg">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                   <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                     <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive"/>
                   </Button>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-28">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes (10%)</span>
                <span>${(cartTotal * 0.1).toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(cartTotal * 1.1).toFixed(2)}</span>
              </div>
               <Separator />
               <div>
                <h4 className="font-semibold mb-2 text-muted-foreground">Payment Methods</h4>
                <div className="flex items-center justify-around gap-2 text-muted-foreground">
                    <div className="flex flex-col items-center gap-1">
                        <CreditCard className="h-6 w-6" />
                        <span className="text-xs">Card</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Smartphone className="h-6 w-6" />
                        <span className="text-xs">UPI</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Truck className="h-6 w-6" />
                        <span className="text-xs">Cash on Delivery</span>
                    </div>
                </div>
               </div>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full" onClick={handleCheckout}>Place Order (Simulation)</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
