import Link from "next/link";
import { VelvetTableLogo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <VelvetTableLogo className="h-6 w-6 text-accent" />
            <span className="font-headline text-xl font-bold">Velvet Table</span>
          </div>
          <div className="text-center md:text-right mt-4 md:mt-0 text-sm text-muted-foreground space-y-1">
            <p>© {new Date().getFullYear()} Velvet Table. All rights reserved.</p>
            <p>
              Built by a passionate developer. Hosted on Firebase.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
