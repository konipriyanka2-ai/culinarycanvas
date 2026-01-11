
import { ShareClient } from './share-client';

export default function SharePage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Share the App
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Spread the word about Velvet Table and share the culinary experience with your friends and family.
        </p>
      </div>
      <ShareClient />
    </div>
  );
}
