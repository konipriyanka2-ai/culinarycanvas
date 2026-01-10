'use client';

import { ChatForm } from './chat-form';

// This is a new client boundary component.
// It simply imports and exports the original ChatForm.
// By dynamically importing this component with ssr: false,
// we ensure the ChatForm and its children only render on the client.
export function ChatFormClient() {
  return <ChatForm />;
}
