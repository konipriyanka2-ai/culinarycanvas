
import {
  ChevronRight,
  Heart,
  HelpCircle,
  History,
  LogOut,
  Newspaper,
  Bell,
  Share2,
  Star,
  User,
  Wallet,
  CreditCard,
  Trophy,
  Bot,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { ThemeSwitcher } from './theme-switcher';
import { NotificationSwitcher } from './notification-switcher';

const settingsGroups = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Profile', href: '/profile' },
      { icon: History, label: 'Order History', href: '/history' },
      { icon: Heart, label: 'Wishlist', href: '/wishlist' },
    ],
  },
  {
    title: 'Rewards & More',
    items: [
      { icon: Trophy, label: 'My Rewards', href: '/rewards' },
      { icon: Wallet, label: 'Offers & Coupons', href: '/offers' },
      { icon: Bot, label: 'Ask the Chef', href: '/#ask-the-chef' },
    ],
  },
  {
    title: 'General',
    items: [
      { component: 'ThemeSwitcher' },
      { component: 'NotificationSwitcher' },
      { icon: CreditCard, label: 'Payment Options', href: '/payment-options' },
      { icon: Share2, label: 'Share the App', href: '/share' },
    ],
  },
  {
    title: 'Support & Information',
    items: [
      { icon: Newspaper, label: 'Our Information', href: '/contact' },
      { icon: Star, label: 'Feeding World', href: '/', isPlaceholder: true },
      { icon: HelpCircle, label: 'Other Information', href: '/' },
    ],
  },
];

const SettingsItem = ({ item }: { item: { icon?: React.ElementType, label?: string, href?: string, description?: string, component?: string, isPlaceholder?: boolean } }) => {
  if (item.component === 'ThemeSwitcher') {
    return <ThemeSwitcher />;
  }
  if (item.component === 'NotificationSwitcher') {
    return <NotificationSwitcher />;
  }
  
  const isPlaceholder = item.isPlaceholder;

  const ItemContent = (
    <div
      className={`px-6 py-4 flex items-center justify-between ${isPlaceholder ? 'opacity-50 cursor-default' : 'hover:bg-muted/50 cursor-pointer'}`}
    >
      <div className="flex items-center gap-4">
        {item.icon && <item.icon className={`h-6 w-6 ${isPlaceholder ? '' : 'text-primary'}`} />}
        <div>
          <p className={`font-medium ${isPlaceholder ? 'text-muted-foreground' : 'text-foreground'}`}>{item.label}</p>
          {item.description && (
            <p className="text-sm text-muted-foreground">{item.description}</p>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </div>
  );

  if (isPlaceholder || !item.href) {
    return <div>{ItemContent}</div>;
  }

  return (
    <Link href={item.href}>
      {ItemContent}
    </Link>
  );
};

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
            {settingsGroups.map((group) => (
              <li key={group.title}>
                <div className="px-6 py-4">
                  <h3 className="text-lg font-semibold text-muted-foreground">{group.title}</h3>
                </div>
                <ul className="divide-y">
                  {group.items.map((item, index) => (
                    <li key={item.label || index}>
                       <SettingsItem item={item} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
             <li>
                <div className="px-6 py-4 flex items-center justify-between cursor-pointer text-destructive opacity-70 hover:opacity-100">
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
