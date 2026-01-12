
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const prizes = [
  '20% Off Main Course',
  'Free Dessert',
  'Try Again Tomorrow',
  'Free Artisan Coffee',
  '10% Off Your Bill',
  'Try Again Tomorrow',
  '$5 Off Appetizer',
  'Try Again Tomorrow',
];
const prizeCount = prizes.length;
const anglePerSlice = 360 / prizeCount;

export function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [finalAngle, setFinalAngle] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);
  const [spinResult, setSpinResult] = useState<string | null>(null);

  const handleSpin = () => {
    if (hasSpun || isSpinning) return;

    setIsSpinning(true);
    // Simulate spinning for a few seconds
    const spinDuration = 4000;
    // Add extra rotations for visual effect
    const extraRotations = 5 * 360;
    // Determine the winning slice
    const winningSliceIndex = Math.floor(Math.random() * prizeCount);
    // Calculate the final angle
    const newFinalAngle =
      extraRotations + (360 - winningSliceIndex * anglePerSlice) - anglePerSlice / 2;

    setFinalAngle(newFinalAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      setSpinResult(prizes[winningSliceIndex]);
    }, spinDuration);
  };

  return (
    <>
      <Card className="shadow-lg text-center overflow-hidden">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">Spin to Win!</CardTitle>
          <CardDescription>
            You get one free spin every 24 hours. Good luck!
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="relative w-full max-w-sm aspect-square my-4">
            <div
              className="relative h-full w-full transition-transform duration-[4000ms] ease-out"
              style={{ transform: `rotate(${finalAngle}deg)` }}
            >
              <Image
                src="https://picsum.photos/seed/spinwheel/500/500"
                alt="A colorful spin-to-win wheel with various prizes"
                fill
                className="object-cover rounded-full pointer-events-none"
                data-ai-hint="color wheel"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150%] z-10">
              <div
                className="w-0 h-0 
                                border-l-[20px] border-l-transparent
                                border-r-[20px] border-r-transparent
                                border-t-[30px] border-t-primary drop-shadow-lg"
              ></div>
            </div>
          </div>
          <Button
            size="lg"
            className="font-bold text-lg tracking-wider mt-4 z-10"
            onClick={handleSpin}
            disabled={isSpinning || hasSpun}
          >
            {isSpinning && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {isSpinning ? 'Spinning...' : hasSpun ? 'Come Back Tomorrow!' : 'SPIN NOW'}
          </Button>
        </CardContent>
      </Card>
      <AlertDialog open={!!spinResult} onOpenChange={() => setSpinResult(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline">
              {spinResult === 'Try Again Tomorrow' ? 'Better Luck Next Time!' : 'Congratulations!'}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base py-4">
              {spinResult === 'Try Again Tomorrow'
                ? "You didn't win a prize this time, but there's always tomorrow."
                : `You've won a "${spinResult}"! It has been added to your rewards.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSpinResult(null)}>
              Awesome!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
