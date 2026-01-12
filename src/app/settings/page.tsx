
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ThemeSwitcher } from './theme-switcher';
import { NotificationSwitcher } from './notification-switcher';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const settingsOptions = [
    {
      title: 'About Velvet Table',
      href: '/#about',
    },
    {
        title: 'Privacy Policy',
        href: '#',
    },
    {
        title: 'Terms of Service',
        href: '#',
    },
    {
        title: 'Contact Support',
        href: '/contact',
    },
     {
        title: 'Ask the Chef',
        href: '/#ask-the-chef',
    }
  ];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16 lg:py-24">
      <div className="mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Settings
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Manage your application preferences.
        </p>
      </div>

      <div className="space-y-8">
        <Card className="shadow-lg bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Display</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border p-0">
            <ThemeSwitcher />
          </CardContent>
        </Card>

        <Card className="shadow-lg bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border p-0">
            <NotificationSwitcher />
          </CardContent>
        </Card>

         <Card className="shadow-lg bg-card border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">About</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border p-0">
            {settingsOptions.map((item) => (
                <Link key={item.title} href={item.href} className="px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer">
                    <span>{item.title}</span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    