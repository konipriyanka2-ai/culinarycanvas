
import { SpinWheel } from './spin-wheel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gift, Star, Trophy } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

const earnedRewards = [
  {
    title: '20% Off Main Course',
    description: 'Received from Spin Wheel',
    date: 'July 15, 2024',
    icon: Gift,
  },
  {
    title: 'Free Artisan Coffee',
    description: 'Loyalty Tier Reward',
    date: 'July 1, 2024',
    icon: Star,
  },
];

const leaderboard = [
    { rank: 1, name: 'Elena', points: 1250, avatarSeed: 'Elena' },
    { rank: 2, name: 'Marcus', points: 1100, avatarSeed: 'Marcus' },
    { rank: 3, name: 'You', points: 980, avatarSeed: 'Alexandre' },
    { rank: 4, name: 'Sophia', points: 950, avatarSeed: 'Sophia' },
    { rank: 5, name: 'Leo', points: 820, avatarSeed: 'Leo' },
]

export default function RewardsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-16">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">
          Your Rewards
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Thank you for your loyalty! Spin the wheel for daily prizes and check your earned rewards.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
            <SpinWheel />
        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Your Tier: Gold</CardTitle>
                    <CardDescription>You are 520 points away from Platinum!</CardDescription>
                </CardHeader>
                <CardContent>
                    <Progress value={65} className="h-3" />
                    <p className="text-sm text-muted-foreground mt-2">980 / 1500 Points</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Trophy /> Leaderboard</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {leaderboard.map((player) => (
                             <li key={player.rank} className={`flex items-center gap-4 p-2 rounded-md ${player.name === 'You' ? 'bg-primary/10' : ''}`}>
                                 <span className="font-bold text-lg w-6 text-center">{player.rank}</span>
                                 <Avatar className="h-10 w-10">
                                     <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${player.avatarSeed}`} />
                                     <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                                 </Avatar>
                                 <span className="font-medium flex-1">{player.name}</span>
                                 <Badge variant={player.name === 'You' ? 'default' : 'secondary'}>{player.points} pts</Badge>
                             </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
       <div className="mt-16">
            <h2 className="font-headline text-3xl font-bold text-center mb-8">
                Your Earned Rewards
            </h2>
             <div className="max-w-3xl mx-auto space-y-4">
            {earnedRewards.map((reward, index) => (
                <Card key={index} className="flex items-center p-4">
                    <reward.icon className="h-8 w-8 mr-4 text-primary" />
                    <div className="flex-grow">
                        <p className="font-semibold">{reward.title}</p>
                        <p className="text-sm text-muted-foreground">{reward.description}</p>
                    </div>
                    <div className="text-right">
                         <Button variant="secondary" size="sm">Redeem</Button>
                         <p className="text-xs text-muted-foreground mt-1">{reward.date}</p>
                    </div>
                </Card>
            ))}
            {earnedRewards.length === 0 && (
                <p className="text-center text-muted-foreground">You haven't earned any rewards yet. Spin the wheel to get started!</p>
            )}
        </div>
       </div>
    </div>
  );
}
