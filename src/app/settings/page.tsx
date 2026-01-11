
import {
  ChevronRight,
  Heart,
  HelpCircle,
  History,
  Image as ImageIcon,
  LogOut,
  Moon,
  Newspaper,
  Bell,
  Share2,
  Shield,
  Star,
  Ticket,
  User,
  Wallet,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const settingsGroups = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Profile', href: '#' },
      { icon: History, label: 'Order History', href: '/history' },
      { icon: Heart, label: 'Wishlist', href: '#' },
    ],
  },
  {
    title: 'General',
    items: [
      { icon: Moon, label: 'Theme', description: 'Light / Dark' },
      { icon: Bell, label: 'Notifications', href: '#' },
      { icon: Share2, label: 'Share the App', href: '#' },
    ],
  },
  {
    title: 'Support & Information',
    items: [
      { icon: Newspaper, label: 'Our Information', href: '#' },
      { icon: Wallet, label: 'Payment & Coupons', href: '#' },
      { icon: Star, label: 'Feeding World', href: '#' },
      { icon: HelpCircle, label: 'Other Information', href: '#' },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">Settings</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Manage your account and app preferences.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardContent className="p-0">
          <ul className="divide-y">
            {settingsGroups.map((group, groupIndex) => (
              <li key={group.title}>
                <div className="px-6 py-4">
                  <h3 className="text-lg font-semibold text-muted-foreground">{group.title}</h3>
                </div>
                <ul className="divide-y">
                  {group.items.map((item) => (
                    <li key={item.label} className="px-6 py-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center gap-4">
                        <item.icon className="h-6 w-6 text-primary" />
                        <div>
                          <p className="font-medium">{item.label}</p>
                          {item.description && (
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
             <li>
                <div className="px-6 py-4 flex items-center justify-between hover:bg-muted/50 cursor-pointer text-destructive">
                  <div className="flex items-center gap-4">
                    <LogOut className="h-6 w-6" />
                    <p className="font-medium">Logout</p>
                  </div>
                  <ChevronRight className="h-5 w-5" />
                </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
