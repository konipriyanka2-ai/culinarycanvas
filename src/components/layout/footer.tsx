import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Twitter, Instagram, Facebook } from "lucide-react";
import { VelvetTableLogo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-secondary/70">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 text-center md:text-left">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block" aria-label="Back to Homepage">
               <div className="flex items-center space-x-2">
                <VelvetTableLogo className="h-8 w-8" />
                <h3 className="font-headline text-2xl font-bold">Velvet Table</h3>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-md mx-auto md:mx-0">
              An immersive restaurant experience where every dish is a masterpiece.
            </p>
          </div>
          
          <nav className="space-y-3" aria-labelledby="footer-visit-us">
            <h4 id="footer-visit-us" className="font-headline text-lg font-semibold">Visit Us</h4>
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>123 Artistry Ave, Flavor Town</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0" />
              <span>Tue-Sun: 5pm - 10pm</span>
            </div>
          </nav>
          
          <nav className="space-y-3" aria-labelledby="footer-contact-us">
            <h4 id="footer-contact-us" className="font-headline text-lg font-semibold">Contact</h4>
            <a href="tel:123-456-7890" className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-primary">
              <Phone className="h-4 w-4 shrink-0" />
              <span>(123) 456-7890</span>
            </a>
            <a href="mailto:contact@velvettable.com" className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-primary">
              <Mail className="h-4 w-4 shrink-0" />
              <span>contact@velvettable.com</span>
            </a>
          </nav>
        </div>
        
        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Velvet Table. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Visit our Twitter"><Twitter className="h-5 w-5"/></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Visit our Instagram"><Instagram className="h-5 w-5"/></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Visit our Facebook"><Facebook className="h-5 w-5"/></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
