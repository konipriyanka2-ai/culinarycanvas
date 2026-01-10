'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the ChatForm with SSR turned off inside a Client Component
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
    ),
  }
);

export function ChatFormLoader() {
  return <ChatFormWithNoSSR />;
}
