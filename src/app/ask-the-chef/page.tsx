import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the ChatForm with SSR turned off
const ChatFormWithNoSSR = dynamic(
  () => import('./chat-form-client').then((mod) => mod.ChatFormClient),
  {
    ssr: false,
    loading: () => (
       <div className="flex flex-col h-[70vh] w-full max-w-3xl mx-auto bg-card border rounded-lg shadow-lg">
          <div className="p-4 border-b flex items-center gap-4">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
          </div>
          <div className="flex-1 p-4" />
          <div className="p-4 border-t flex items-center gap-2">
             <Skeleton className="h-10 w-10 rounded-md" />
             <Skeleton className="h-10 flex-1 rounded-md" />
             <Skeleton className="h-10 w-10 rounded-md" />
          </div>
       </div>
    )
  }
);

export default function AskTheChefPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Ask the Chef
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Have a question about our menu? Wondering about the perfect wine
          pairing or our vegetarian options? Our AI assistant, Chef Velvet, is
          here to help!
        </p>
      </div>
      <ChatFormWithNoSSR />
    </div>
  );
}
