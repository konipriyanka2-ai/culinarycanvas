
'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { EditProfileForm } from './edit-profile-form';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  CreditCard,
  Gift,
  History,
  Info,
  LogOut,
  Settings,
  Share2,
  ShieldCheck,
  Star,
  User as UserIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type User = {
  name: string;
  email: string;
  avatar: string;
  initials: string;
};

const paymentMethods = [
  {
    name: 'Google Pay',
    iconUrl: 'https://picsum.photos/seed/googlepay/40/40',
    details: '**** **** **** 1234',
  },
  {
    name: 'PhonePe',
    iconUrl: 'https://picsum.photos/seed/phonepe/40/40',
    details: 'john.doe@upi',
  },
  {
    name: 'Cash on Delivery',
    iconUrl: null,
    details: 'Pay at the time of delivery',
  },
];

const profileLinks = [
  { href: '/history', icon: History, label: 'Order History' },
  { href: '/rewards', icon: Gift, label: 'My Rewards' },
  { href: '/settings', icon: Settings, label: 'App Settings' },
  { href: '/share', icon: Share2, label: 'Share with Friends' },
];

const infoLinks = [
    { href: '/contact', icon: Info, label: 'About Us & Contact' },
    { href: '/reviews', icon: Star, label: 'Rate Your Experience' },
    { href: '#', icon: ShieldCheck, label: 'Privacy Policy' },
]

export default function ProfilePage() {
  const { toast } = useToast();
  const [user, setUser] = useState<User>({
    name: 'Alexandre',
    email: 'alexandre@example.com',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Alexandre',
    initials: 'A',
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleProfileSave = (data: { name: string; email: string }) => {
    setUser((prev) => ({
      ...prev,
      ...data,
      initials: data.name.charAt(0).toUpperCase(),
      avatar: `https://api.dicebear.com/8.x/lorelei/svg?seed=${data.name}`,
    }));
    setIsEditDialogOpen(false);
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved successfully.',
    });
  };

  return (
    <div className="bg-muted/40 min-h-screen">
      <div className="container mx-auto px-4 py-8 lg:py-16 max-w-4xl">
        <Card className="overflow-hidden shadow-lg border-primary/10">
          <CardHeader className="bg-card p-6 flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-3xl">{user.initials}</AvatarFallback>
            </Avatar>
            <div className="text-center md:text-left">
              <CardTitle className="font-headline text-3xl">{user.name}</CardTitle>
              <CardDescription className="text-lg">{user.email}</CardDescription>
            </div>
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="md:ml-auto mt-4 md:mt-0">
                  Edit Profile
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Your Profile</DialogTitle>
                </DialogHeader>
                <EditProfileForm user={user} onSave={handleProfileSave} />
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent className="p-6 space-y-8 bg-background">
            
            {/* Payment Methods */}
            <section>
              <h3 className="font-headline text-xl font-semibold mb-4">Payment Methods</h3>
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div key={method.name} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                    <div className="flex items-center gap-4">
                      {method.iconUrl ? (
                         <Image
                            src={method.iconUrl}
                            alt={`${method.name} logo`}
                            width={40}
                            height={40}
                            className="rounded-md"
                          />
                      ) : (
                          <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center">
                              <CreditCard className="w-6 h-6 text-muted-foreground"/>
                          </div>
                      )}
                      <div>
                        <p className="font-medium">{method.name}</p>
                        <p className="text-sm text-muted-foreground">{method.details}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">Manage</Button>
                  </div>
                ))}
              </div>
               <Button variant="outline" className="w-full mt-4">Add Payment Method</Button>
            </section>
            
            <Separator />
            
            {/* Main Links */}
            <section className="grid grid-cols-2 gap-4">
                {profileLinks.map((link) => (
                    <Link href={link.href} key={link.label}>
                        <div className="p-4 rounded-lg border bg-card hover:bg-muted transition-colors h-full">
                            <link.icon className="h-8 w-8 mb-2 text-primary" />
                            <p className="font-semibold">{link.label}</p>
                        </div>
                    </Link>
                ))}
            </section>
            
            <Separator />

             {/* Info & Support */}
             <section>
                 <div className="space-y-1">
                     {infoLinks.map((link) => (
                         <Link href={link.href} key={link.label} className={cn('flex items-center p-3 rounded-lg hover:bg-muted -mx-3 transition-colors')}>
                             <link.icon className="h-5 w-5 mr-3 text-muted-foreground" />
                             <span>{link.label}</span>
                         </Link>
                     ))}
                 </div>
             </section>

             <Separator />
            
            {/* Logout */}
            <Button variant="destructive" className="w-full">
                <LogOut className="mr-2 h-5 w-5" />
                Logout
            </Button>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
