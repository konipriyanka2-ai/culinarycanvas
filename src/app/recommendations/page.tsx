import { RecommendationForm } from "./recommendation-form";

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          AI-Powered Recommendations
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a craving or a specific ingredient in mind? Upload a photo, and
          let our AI chef suggest a dish from our menu just for you.
        </p>
      </div>
      <RecommendationForm />
    </div>
  );
}
