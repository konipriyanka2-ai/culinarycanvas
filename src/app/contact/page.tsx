import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Contact Us
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We'd love to hear from you. Reach out with any questions or for special inquiries.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
              <Textarea placeholder="Your Message" rows={5} />
              <Button size="lg" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
           <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Visit Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                <span>123 Artistry Ave, Flavor Town</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="h-6 w-6 text-primary" />
                <span>Tue-Sun: 5pm - 10pm</span>
              </div>
            </CardContent>
          </Card>
           <Card>
             <CardHeader>
              <CardTitle className="font-headline text-2xl">Get in Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <a href="tel:123-456-7890" className="flex items-center gap-4 hover:text-primary">
                <Phone className="h-6 w-6 text-primary" />
                <span>(123) 456-7890</span>
              </a>
              <a href="mailto:contact@velvettable.com" className="flex items-center gap-4 hover:text-primary">
                <Mail className="h-6 w-6 text-primary" />
                <span>contact@velvettable.com</span>
              </a>
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
