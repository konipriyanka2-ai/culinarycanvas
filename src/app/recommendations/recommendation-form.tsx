"use client";

import { useState, useRef, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import Image from "next/image";
import { getRecommendationAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Upload, X, Bot, Lightbulb, Image as ImageIcon, Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  success: false,
  suggestions: undefined,
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export function RecommendationForm() {
  const [state, formAction] = useFormState(
    getRecommendationAction,
    initialState
  );
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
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
  
  const handleReset = () => {
    setImagePreview(null);
    setImageData(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    // A bit of a hack to reset useFormState
    formAction(new FormData());
  }

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardContent className="p-6">
        <form action={formAction}>
          <input type="hidden" name="imageDataUri" value={imageData || ""} />
          <div className="grid gap-6">
            {!imagePreview ? (
               <div className="space-y-2">
                 <Label htmlFor="image-upload" className="font-headline text-lg">Upload Image</Label>
                 <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} />
                 <p className="text-sm text-muted-foreground">Upload a photo of food or an ingredient (max 4MB).</p>
               </div>
            ) : (
              <div className="space-y-4">
                <div className="relative aspect-video w-full rounded-md overflow-hidden border">
                    <Image src={imagePreview} alt="Image preview" fill className="object-contain" />
                    <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={handleReset}>
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove image</span>
                    </Button>
                </div>
                 <SubmitButton />
              </div>
            )}
            
            {state.suggestions && state.suggestions.length > 0 && (
                 <Alert>
                    <Bot className="h-4 w-4" />
                    <AlertTitle className="font-headline">Our AI Chef Suggests</AlertTitle>
                    <AlertDescription>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                        {state.suggestions.map((suggestion, index) => (
                            <li key={index}>{suggestion}</li>
                        ))}
                        </ul>
                    </AlertDescription>
                </Alert>
            )}

            {state.success && state.suggestions?.length === 0 && (
                 <Alert>
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle className="font-headline">Hmm...</AlertTitle>
                    <AlertDescription>
                       Our AI chef couldn't find a specific match, but we have a full menu of delicious options to explore!
                    </AlertDescription>
                </Alert>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
