import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Smartphone, Truck, ShieldCheck } from 'lucide-react';

const paymentMethods = [
  {
    icon: <CreditCard className="h-8 w-8 text-primary" />,
    title: 'Online Payment',
    description: 'We accept all major credit and debit cards.',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    title: 'UPI / BHIM',
    description: 'Pay securely with any UPI app, including Google Pay and PhonePe.',
  },
    {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>,
    title: 'PhonePe',
    description: 'Direct payments available through the PhonePe app.',
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: 'Cash on Delivery',
    description: 'Pay with cash when your order is delivered (for home delivery only).',
  },
];

export default function PaymentOptionsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Payment Options
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We offer a variety of secure and convenient ways to pay for your culinary experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {paymentMethods.map((method, index) => (
          <Card key={index} className="flex items-center p-6 shadow-md hover:shadow-primary/10 transition-shadow">
            <div className="mr-6">{method.icon}</div>
            <div>
              <h3 className="font-bold text-xl">{method.title}</h3>
              <p className="text-muted-foreground">{method.description}</p>
            </div>
          </Card>
        ))}
         <Card className="flex items-center p-6 shadow-md hover:shadow-primary/10 transition-shadow md:col-span-2 bg-muted/30 border-dashed">
            <div className="mr-6"><ShieldCheck className="h-8 w-8 text-green-600" /></div>
            <div>
              <h3 className="font-bold text-xl text-green-700">Secure Transactions</h3>
              <p className="text-muted-foreground">All online payments are processed through secure, encrypted gateways to protect your information.</p>
            </div>
          </Card>
      </div>
    </div>
  );
}
