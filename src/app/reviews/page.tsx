import { FeedbackForm } from '@/components/common/feedback-form';
import { Testimonials } from '@/components/common/testimonials';

export default function ReviewsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          From Our Guests
        </h1>
        <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
          Hear what our patrons are saying about their Velvet Table experience.
        </p>
      </div>
      <Testimonials />
      <div className="max-w-2xl mx-auto mt-16">
        <h3 className="font-headline text-3xl font-bold text-center mb-8">
          Share Your Experience
        </h3>
        <FeedbackForm />
      </div>
    </div>
  );
}
