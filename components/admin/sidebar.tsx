'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { LayoutDashboard, Users, Trophy, BookOpen, ImageIcon, CheckCircle, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const adminMenuItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/players', label: 'Players', icon: Trophy },
  { href: '/admin/matches', label: 'Matches', icon: Trophy },
  { href: '/admin/blog', label: 'Blog Posts', icon: BookOpen },
  { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/admin/approvals', label: 'Approvals', icon: CheckCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="w-64 border-r border-border bg-sidebar text-sidebar-foreground min-h-screen flex flex-col fixed left-0 top-0 h-screen overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold">Brotherhood Admin</h1>
        <p className="text-xs text-sidebar-muted-foreground mt-2 capitalize">
          {user?.role} Panel
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {adminMenuItems
            .filter((item) => isAdmin || !['approvals'].includes(item.label.toLowerCase()))
            .map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'hover:bg-sidebar-accent text-sidebar-foreground'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="outline"
          className="w-full gap-2 justify-start"
          onClick={logout}
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
