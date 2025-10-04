'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { User, Briefcase, Lock } from 'lucide-react';

const settingsNavItems = [
  {
    name: 'Profile',
    href: '/settings/profile',
    icon: User,
  },
  {
    name: 'HR Account',
    href: '/settings/hr-accounts',
    icon: Briefcase,
  },
    {
    name: 'Security',
    href: '/settings/security',
    icon: Lock,
  },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, profile, and email settings.
        </p>
      </div>

      <div className="space-y-6">
        <nav className="flex space-x-2 border-b">
            {settingsNavItems.map((item) => (
            <Link
                key={item.name}
                href={item.href}
                className={cn(
                'inline-flex items-center gap-2 py-2 px-3 text-sm font-medium transition-colors hover:bg-muted rounded-t-md',
                pathname === item.href
                    ? 'border-b-2 border-primary'
                    : 'text-muted-foreground'
                )}
            >
                <item.icon className="h-4 w-4" />
                {item.name}
            </Link>
            ))}
        </nav>
        <div className="flex-1 lg:max-w-4xl">{children}</div>
      </div>
      
    </div>
  );
}
