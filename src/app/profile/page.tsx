
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Crown, Gift, Pizza, ShoppingBag, Trophy } from 'lucide-react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { EditProfileForm } from './edit-profile-form';

type User = {
  name: string;
  email: string;
  avatar: string;
  avatarImage: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<User>({
    name: 'Alexandra Chen',
    email: 'alex.chen@example.com',
    avatar: 'AC',
    avatarImage: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Alexandra Chen',
  });
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleProfileUpdate = (data: { name: string; email: string }) => {
    setUser((prevUser) => ({
      ...prevUser,
      name: data.name,
      email: data.email,
      avatar: data.name
        .split(' ')
        .map((n) => n[0])
        .join(''),
      avatarImage: `https://api.dicebear.com/8.x/lorelei/svg?seed=${data.name}`,
    }));
    setIsEditDialogOpen(false);
  };

  const stats = [
    {
      icon: <ShoppingBag className="h-6 w-6 text-primary" />,
      value: '24',
      label: 'Total Orders',
    },
    {
      icon: <Pizza className="h-6 w-6 text-primary" />,
      value: 'Canvas Carbonara',
      label: 'Favorite Dish',
    },
    {
      icon: <Crown className="h-6 w-6 text-primary" />,
      value: 'Gold Tier',
      label: 'Loyalty Status',
    },
    {
      icon: <Gift className="h-6 w-6 text-primary" />,
      value: '3',
      label: 'Rewards Available',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
              <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-primary">
                <AvatarImage src={user.avatarImage} alt={user.name} />
                <AvatarFallback className="text-4xl">{user.avatar}</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left flex-grow">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground text-lg mt-1">{user.email}</p>
              </div>
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Trophy className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                      Update your name and email address.
                    </DialogDescription>
                  </DialogHeader>
                  <EditProfileForm user={user} onSave={handleProfileUpdate} />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
          <Separator />
          <CardContent className="p-6 md:p-8">
            <h2 className="font-headline text-2xl font-bold mb-6">Your Stats</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 bg-muted/50 rounded-lg flex flex-col items-center justify-center"
                >
                  {stat.icon}
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <Card className="shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Order History</CardTitle>
              <CardDescription>
                View your past orders and re-order your favorites.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/history">View History</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">My Rewards</CardTitle>
              <CardDescription>
                Check your points, badges, and available rewards.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/rewards">View Rewards</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
