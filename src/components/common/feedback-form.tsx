'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Star, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const feedbackSchema = z.object({
  rating: z.number().min(1, 'Please select a rating.'),
  comment: z.string().min(10, 'Please enter at least 10 characters.'),
});

export function FeedbackForm() {
  const { toast } = useToast();
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      rating: 0,
      comment: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof feedbackSchema>) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Feedback submitted:', data);
    toast({
      title: 'Feedback Submitted!',
      description: "Thank you for sharing your experience with us. We'll use it to get even better.",
    });
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-medium text-center block mb-2">
                    Your Rating
                  </FormLabel>
                  <FormControl>
                    <div
                      className="flex justify-center gap-2"
                      onMouseLeave={() => setHoveredRating(0)}
                    >
                      {[...Array(5)].map((_, index) => {
                        const ratingValue = index + 1;
                        return (
                          <button
                            type="button"
                            key={ratingValue}
                            onMouseEnter={() => setHoveredRating(ratingValue)}
                            onClick={() => field.onChange(ratingValue)}
                            className="focus:outline-none"
                            aria-label={`Rate ${ratingValue} out of 5 stars`}
                          >
                            <Star
                              className={cn(
                                'h-10 w-10 cursor-pointer transition-colors',
                                ratingValue <= (hoveredRating || field.value)
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-muted-foreground/50'
                              )}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-medium">Your Comments</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us what you loved or what we can improve."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Feedback'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
