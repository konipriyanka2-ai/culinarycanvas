
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Share2, Copy, QrCode } from 'lucide-react';

export function ShareClient() {
  const { toast } = useToast();
  const [appUrl, setAppUrl] = useState('');
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    // This ensures window is available
    setAppUrl(window.location.origin);
    // Check if the Web Share API is available
    if (navigator.share) {
      setCanShare(true);
    }
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: 'Velvet Table Restaurant',
      text: 'Check out this amazing restaurant, Velvet Table! I think you\'ll love their menu.',
      url: appUrl,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        throw new Error("Web Share API not supported");
      }
    } catch (err: any) {
        // NotAllowedError is thrown when the user dismisses the share sheet.
        // We can safely ignore this error.
        if (err.name === 'NotAllowedError') {
            return;
        }
      console.error('Error sharing:', err);
      // Fallback for when sharing fails or is not supported
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(appUrl).then(() => {
      toast({
        title: 'Link Copied!',
        description: 'The app link has been copied to your clipboard.',
      });
    }, (err) => {
      console.error('Failed to copy text: ', err);
      toast({
        variant: 'destructive',
        title: 'Failed to Copy',
        description: 'Could not copy the link to your clipboard.',
      });
    });
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(appUrl)}`;

  return (
    <Card className="max-w-md mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-center">Share with Friends</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {canShare && (
          <Button size="lg" className="w-full text-lg" onClick={handleShare}>
            <Share2 className="mr-2" />
            Share Now
          </Button>
        )}

        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground text-center">Or share the link directly:</p>
          <div className="flex gap-2">
            <Input value={appUrl} readOnly />
            <Button variant="outline" size="icon" onClick={copyToClipboard}>
              <Copy />
              <span className="sr-only">Copy link</span>
            </Button>
          </div>
        </div>

        <div className="space-y-4 text-center">
            <p className="text-sm font-medium text-muted-foreground text-center">Scan the QR Code</p>
            <div className="flex justify-center items-center bg-white p-4 rounded-lg border">
                {appUrl ? (
                    <Image
                        src={qrCodeUrl}
                        alt="QR code to share the app"
                        width={200}
                        height={200}
                    />
                ) : (
                    <div className="w-[200px] h-[200px] bg-muted animate-pulse rounded-md" />
                )}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
