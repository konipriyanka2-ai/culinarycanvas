import { ChatFormLoader } from './chat-form-loader';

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
      <ChatFormLoader />
    </div>
  );
}
