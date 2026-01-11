
'use client';

import { Bell } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function NotificationSwitcher() {
  const [isChecked, setIsChecked] = useState(true);
  const { toast } = useToast();

  const toggleNotifications = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    toast({
      title: 'Notifications',
      description: `Push notifications have been ${newCheckedState ? 'enabled' : 'disabled'}.`,
    });
  };

  return (
    <div className="px-6 py-4 flex items-center justify-between cursor-pointer" onClick={toggleNotifications}>
      <div className="flex items-center gap-4">
        <Bell className="h-6 w-6 text-primary" />
        <div>
          <Label htmlFor="notification-switch" className="font-medium text-foreground cursor-pointer">
            Push Notifications
          </Label>
          <p className="text-sm text-muted-foreground">Enable or disable push notifications</p>
        </div>
      </div>
      <Switch
        id="notification-switch"
        checked={isChecked}
        onCheckedChange={toggleNotifications}
        aria-label="Toggle notifications"
      />
    </div>
  );
}
