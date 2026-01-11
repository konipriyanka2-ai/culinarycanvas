
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartProvider } from '@/hooks/use-cart.tsx';
import { BottomNav } from '@/components/layout/bottom-nav';
import { OrderHistoryProvider } from '@/hooks/use-order-history';
import { ThemeProvider } from '@/app/providers';

export const metadata: Metadata = {
  title: 'Velvet Table | Exquisite Dining & Culinary Art',
  description:
    'Experience an immersive culinary journey at Velvet Table. We transform the finest ingredients into edible masterpieces, offering a global menu that feels like art. Reserve your table today.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <OrderHistoryProvider>
            <CartProvider>
              <div className="relative flex min-h-screen flex-col">
                <Header />
                <main className="flex-1 pb-20 md:pb-0">{children}</main>
                <Footer />
              </div>
              <BottomNav />
              <Toaster />
            </CartProvider>
          </OrderHistoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
