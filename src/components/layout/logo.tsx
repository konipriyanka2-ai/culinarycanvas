import { cn } from '@/lib/utils';
import React from 'react';

export function VelvetTableLogo({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <path
        d="M20,30 Q50,10 80,30 T20,30"
        stroke="currentColor"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25,40 Q50,20 75,40"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="15" y="45" width="70" height="10" rx="5" />
      <path d="M30 55 L30 85" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M70 55 L70 85" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 85 L80 85" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
