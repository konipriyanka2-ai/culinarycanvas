
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Clock, Mail, MapPin, Phone, Award, Wine, User, ChefHat } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-16">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-accent">
          Get in Touch
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We'd love to hear from you. Reach out with any questions, for special inquiries, or to share your experience.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
        {/* Contact Form */}
        <Card className="shadow-lg h-fit bg-card border-primary/20 lg:order-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <Input placeholder="Your Name" aria-label="Your Name"/>
              <Input type="email" placeholder="Your Email" aria-label="Your Email" />
              <Textarea placeholder="Your Message" rows={6} aria-label="Your Message" />
              <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Send Message</Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Info & Map */}
        <div className="space-y-8 lg:order-1">
           <Card className="shadow-lg bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Visit Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-accent" />
                <span>123 Artistry Ave, Flavor Town, USA</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="h-6 w-6 text-accent" />
                <span>Tue-Sun: 5:00 PM - 10:00 PM</span>
              </div>
               <a href="tel:123-456-7890" className="flex items-center gap-4 hover:text-accent transition-colors">
                <Phone className="h-6 w-6 text-accent" />
                <span>(123) 456-7890</span>
              </a>
              <a href="mailto:contact@velvettable.com" className="flex items-center gap-4 hover:text-accent transition-colors">
                <Mail className="h-6 w-6 text-accent" />
                <span>contact@velvettable.com</span>
              </a>
            </CardContent>
          </Card>
           <div className="aspect-[4/3] bg-muted rounded-lg shadow-lg">
                <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">
                    <Image
                        src="https://picsum.photos/seed/map/800/600"
                        alt="A map showing the location of Velvet Table restaurant."
                        width={800}
                        height={600}
                        className="w-full h-full object-cover rounded-lg"
                        data-ai-hint="map location"
                    />
                </a>
            </div>
        </div>
      </div>

       {/* Meet the Team Section */}
       <section id="meet-the-team" className="pt-24 lg:pt-32">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl lg:text-5xl font-bold">Meet the Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">The artists behind your unforgettable dining experience.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="bg-card border-primary/10 text-center">
            <CardContent className="p-6">
              <ChefHat className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-headline text-2xl font-bold">Chef Antoine</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-2">Head Chef</p>
              <p className="text-sm text-muted-foreground">With over 20 years of experience in Michelin-starred kitchens, Chef Antoine brings a passion for innovation and a deep respect for tradition to every dish.</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-primary/10 text-center">
            <CardContent className="p-6">
              <Wine className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-headline text-2xl font-bold">Isabella Rossi</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-2">Sommelier</p>
              <p className="text-sm text-muted-foreground">Isabella travels the world to curate our award-winning wine list. Her expertise lies in finding the perfect pairing to elevate your meal from delicious to divine.</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-primary/10 text-center">
            <CardContent className="p-6">
              <User className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-headline text-2xl font-bold">Julian Wright</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-2">Restaurant Manager</p>
              <p className="text-sm text-muted-foreground">Julian ensures that every aspect of your visit is seamless. From your reservation to your departure, his goal is to provide warm, attentive, and flawless service.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
