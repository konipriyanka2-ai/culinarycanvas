
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
    {
        name: 'Marco Veratti',
        role: 'Head Chef & Founder',
        bio: 'With over 20 years of experience in Michelin-starred kitchens, Chef Marco brings a passion for innovation and a deep respect for tradition to every dish.',
        avatar: 'MV',
        imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixid=MnwzODU2NTZ8MHwxfGFsbHx8fHx8fHx8fDE2NzM4NTMwNzc&ixlib=rb-4.0.3&q=80&w=400&h=400&fit=crop',
        imageHint: 'portrait chef'
    },
    {
        name: 'Isabella Rossi',
        role: 'Sommelier',
        bio: 'Isabella travels the world to curate our exceptional wine list, finding the perfect pairing to elevate your dining experience.',
        avatar: 'IR',
        imageUrl: 'https://images.unsplash.com/photo-1529686342152-a421637c7533?ixid=MnwzODU2NTZ8MHwxfGFsbHx8fHx8fHx8fDE2NzM4NTMyMTg&ixlib=rb-4.0.3&q=80&w=400&h=400&fit=crop',
        imageHint: 'portrait sommelier'
    },
    {
        name: 'Leo Gupta',
        role: 'Restaurant Manager',
        bio: 'Leo ensures every guest feels welcomed and every detail is perfect. His dedication to hospitality is the heart of the Velvet Table experience.',
        avatar: 'LG',
        imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixid=MnwzODU2NTZ8MHwxfGFsbHx8fHx8fHx8fDE2NzM4NTMzOTM&ixlib=rb-4.0.3&q=80&w=400&h=400&fit=crop',
        imageHint: 'portrait manager'
    }
];

export default function ContactPage() {
    const galleryImage1 = PlaceHolderImages.get('story-1');
    const galleryImage2 = PlaceHolderImages.get('story-2');
    const teamBanner = PlaceHolderImages.get('team-banner');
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
            <h2 className="font-headline text-4xl lg:text-5xl font-bold text-accent">Meet the Team</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">The passion and expertise behind every plate.</p>
        </div>
        {teamBanner && (
          <div className="mb-12 max-w-5xl mx-auto">
            <Image 
              src={teamBanner.imageUrl} 
              alt={teamBanner.description}
              width={1080}
              height={400}
              className="rounded-lg shadow-lg object-cover w-full h-auto aspect-[16/6]"
              data-ai-hint={teamBanner.imageHint}
            />
          </div>
        )}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member) => (
                <Card key={member.name} className="text-center flex flex-col items-center pt-8 bg-card border-primary/20 overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                    <Avatar className="w-32 h-32 mb-4 border-4 border-primary/30">
                        <AvatarImage src={member.imageUrl} alt={`Portrait of ${member.name}`} data-ai-hint={member.imageHint} />
                        <AvatarFallback>{member.avatar}</AvatarFallback>
                    </Avatar>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">{member.name}</CardTitle>
                        <p className="text-accent font-semibold">{member.role}</p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="pt-24 lg:pt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {galleryImage1 && (
                <Image src={galleryImage1.imageUrl} alt={galleryImage1.description} width={600} height={400} className="rounded-lg shadow-lg object-cover w-full h-full" data-ai-hint={galleryImage1.imageHint}/>
            )}
            {galleryImage2 && (
                <Image src={galleryImage2.imageUrl} alt={galleryImage2.description} width={600} height={400} className="rounded-lg shadow-lg object-cover w-full h-full" data-ai-hint={galleryImage2.imageHint}/>
            )}
        </div>
      </section>
    </div>
  );
}
