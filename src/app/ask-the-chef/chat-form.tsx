'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { askTheChefAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Paperclip,
  Send,
  User,
  Loader2,
  Sparkles,
  X,
  Bot,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { VelvetTableLogo } from '@/components/layout/logo';

type Message = {
  role: 'user' | 'model';
  text: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Send />
      )}
      <span className="sr-only">Send</span>
    </Button>
  );
}

export function ChatForm() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        // 4MB limit
        toast({
          variant: 'destructive',
          title: 'Image too large',
          description: 'Please upload an image smaller than 4MB.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageData(reader.result as string);
        setImagePreview(URL.createObjectURL(file));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageReset = () => {
    setImageData(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userInput.trim() && !imageData) return;

    const currentInput = userInput;
    const currentImageData = imageData;
    const currentImagePreview = imagePreview;

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: currentInput },
    ]);
    setUserInput('');
    handleImageReset();
    setIsPending(true);

    const result = await askTheChefAction({
      history: messages.map(m => ({ role: m.role, text: m.text })),
      imageDataUri: currentImageData || undefined,
    });
    
    setIsPending(false);

    if (result.success && result.response) {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: result.response! },
      ]);
    } else {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: result.error,
      });
      // Restore user input on error
      setMessages(prev => prev.slice(0, -1));
      setUserInput(currentInput);
      setImageData(currentImageData);
      setImagePreview(currentImagePreview);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] w-full max-w-3xl mx-auto bg-card border rounded-lg shadow-lg">
      <div className="p-4 border-b flex items-center gap-4">
         <Avatar>
            <AvatarFallback className='bg-primary text-primary-foreground'>
                <Bot />
            </AvatarFallback>
        </Avatar>
        <div>
            <h2 className="font-bold text-lg">Chef Velvet</h2>
            <p className="text-sm text-muted-foreground">Your AI culinary assistant</p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground p-8">
              <Sparkles className="mx-auto h-12 w-12 mb-4" />
              <p>Ask me anything about the menu!</p>
              <p className="text-sm">e.g., "What are your most popular vegetarian dishes?" or "What wine pairs well with the steak?"</p>
            </div>
          )}
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'model' && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-5 h-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md lg:max-w-lg rounded-xl px-4 py-3 text-sm whitespace-pre-wrap',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.text}
              </div>
               {message.role === 'user' && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback>
                    <User className="w-5 h-5"/>
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isPending && (
             <div className="flex items-start gap-3 justify-start">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-5 h-5"/>
                  </AvatarFallback>
                </Avatar>
                 <div className="bg-muted rounded-xl px-4 py-3 flex items-center space-x-2">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Chef Velvet is thinking...</span>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        {imagePreview && (
          <div className="relative mb-2 w-24 h-24 rounded-md overflow-hidden border">
            <Image
              src={imagePreview}
              alt="Upload preview"
              fill
              className="object-cover"
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute top-1 right-1 h-6 w-6"
              onClick={handleImageReset}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            id="image-upload"
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip />
            <span className="sr-only">Attach image</span>
          </Button>
          <Input
            autoComplete="off"
            name="message"
            placeholder="Type your message..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
          <Button type="submit" size="icon" disabled={isPending || (!userInput.trim() && !imageData)}>
            {isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Send />
            )}
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
