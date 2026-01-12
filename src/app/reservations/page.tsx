
import { ReservationFormLoader } from "./reservation-form-loader";

export default function ReservationsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Reserve Your Table
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Secure your spot at Velvet Table for an unforgettable dining experience. For parties larger than 8, please contact us directly.
        </p>
      </div>
      <ReservationFormLoader />
    </div>
  );
}
