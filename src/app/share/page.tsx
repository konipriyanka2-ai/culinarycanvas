
import { ShareClient } from './share-client';

export default function SharePage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Share the Experience
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
          Love Velvet Table? Share it with your friends and family. They'll thank you for it!
        </p>
      </div>
      <ShareClient />
    </div>
  );
}
