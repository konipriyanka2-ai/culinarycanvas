

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Award, Gift, Star, Ticket, Trophy, Users } from 'lucide-react';
import Image from 'next/image';

const rewards = [
    {
        title: '20% Off Your Next Main Course',
        description: 'Valid for one main course. Expires in 3 days.',
        code: 'SPINWIN20',
        expires: '3 days',
        qrValue: 'SPINWIN20',
    },
    {
        title: 'Free Artisan Coffee',
        description: 'Get a free coffee with any dessert purchase. Expires in 1 week.',
        code: 'COFFEEPAL',
        expires: '7 days',
        qrValue: 'COFFEEPAL',
    },
];

const badges = [
    { icon: <Star className="h-8 w-8" />, title: 'First Visit!', description: 'Welcome to the club.' },
    { icon: <Award className="h-8 w-8" />, title: 'Streak Starter', description: 'Visited 3x in a month.' },
    { icon: <Gift className="h-8 w-8" />, title: 'Generous Tipper', description: 'You are appreciated!' },
    { icon: <Trophy className="h-8 w-8 text-amber-400" />, title: 'Gourmand', description: 'Tried 10+ dishes.' },
];

const leaderboard = [
    { rank: 1, name: 'Alexandra C.', points: 2450, avatar: 'AC' },
    { rank: 2, name: 'You', points: 2100, avatar: 'U', isCurrentUser: true },
    { rank: 3, name: 'Benjamin C.', points: 1980, avatar: 'BC' },
    { rank: 4, name: 'David L.', points: 1850, avatar: 'DL' },
    { rank: 25, name: '...', points: 0, isPlaceholder: true },
];


export default function RewardsPage() {

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Velvet Rewards
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Play, win, and get rewarded for your loyalty. Your next delicious prize is just a spin away!
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-12">
            
          {/* Spin the Wheel */}
          <Card className="shadow-lg text-center overflow-hidden">
             <CardHeader>
                <CardTitle className="font-headline text-3xl text-primary">Spin to Win!</CardTitle>
                <CardDescription>You get one free spin every 24 hours. Good luck!</CardDescription>
             </CardHeader>
             <CardContent className="flex flex-col items-center">
                <div className="relative w-full max-w-sm aspect-square my-4">
                    {/* Placeholder for a spin wheel graphic */}
                    <div className="relative h-full w-full">
                        <Image src="https://picsum.photos/seed/spinwheel/500/500" alt="Spin Wheel" fill className="object-cover rounded-full pointer-events-none" data-ai-hint="color wheel" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150%] z-10">
                            <div className="w-0 h-0 
                                border-l-[20px] border-l-transparent
                                border-r-[20px] border-r-transparent
                                border-t-[30px] border-t-primary drop-shadow-lg">
                            </div>
                        </div>
                    </div>
                </div>
                <Button size="lg" className="font-bold text-lg tracking-wider mt-4 z-10">
                    SPIN NOW
                </Button>
             </CardContent>
          </Card>

          {/* My Rewards */}
          <div>
            <h2 className="font-headline text-3xl font-bold mb-4">My Rewards</h2>
            <div className="space-y-4">
                {rewards.map(reward => (
                    <Card key={reward.code} className="flex flex-col md:flex-row shadow-sm">
                        <div className="flex-grow p-6">
                            <h3 className="font-bold text-xl text-primary">{reward.title}</h3>
                            <p className="text-muted-foreground mt-1">{reward.description}</p>
                            <div className="mt-4">
                                <p className="text-sm font-bold">Expires in: {reward.expires}</p>
                                <Progress value={reward.expires.includes('3') ? 40 : 80} className="w-full h-2 mt-1" />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center p-6 bg-muted/50 border-t md:border-t-0 md:border-l">
                             <div className="w-24 h-24 bg-white p-2 rounded-md">
                                <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${reward.qrValue}`} alt="QR Code" width={100} height={100} />
                            </div>
                            <p className="mt-2 text-xs text-muted-foreground">Show QR in-store</p>
                        </div>
                    </Card>
                ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Leaderboard */}
             <Card className="shadow-lg">
                <CardHeader className="flex-row items-center gap-4">
                     <Trophy className="h-8 w-8 text-amber-400" />
                     <div>
                        <CardTitle className="font-headline text-2xl">Leaderboard</CardTitle>
                        <CardDescription>Top gourmands of the month</CardDescription>
                     </div>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {leaderboard.map(user => (
                            <li key={user.rank} className={`flex items-center p-2 rounded-md ${user.isCurrentUser ? 'bg-primary/20' : ''}`}>
                                <span className={`font-bold w-8 text-lg ${user.rank <=3 ? 'text-amber-500' : 'text-muted-foreground'}`}>{user.rank}</span>
                                <div className="flex items-center gap-3 flex-grow">
                                     <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${user.isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                         {user.avatar}
                                    </div>
                                    <span className={`font-medium ${user.isCurrentUser ? 'font-bold text-primary' : ''}`}>{user.name}</span>
                                </div>
                                <span className="font-bold text-muted-foreground">{user.points > 0 ? `${user.points} pts` : ''}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {/* Badges */}
            <Card className="shadow-lg">
                <CardHeader className="flex-row items-center gap-4">
                     <Award className="h-8 w-8 text-primary" />
                     <div>
                        <CardTitle className="font-headline text-2xl">My Badges</CardTitle>
                        <CardDescription>Your culinary achievements</CardDescription>
                     </div>
                </CardHeader>
                <CardContent className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
                    {badges.map(badge => (
                         <div key={badge.title} className="flex flex-col items-center text-center p-3 bg-muted/50 rounded-lg">
                            <div className="text-primary">{badge.icon}</div>
                            <p className="font-bold text-sm mt-2">{badge.title}</p>
                            <p className="text-xs text-muted-foreground">{badge.description}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
