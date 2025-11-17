'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { ThemeToggle } from './theme-toggle';
import { MobileNav } from './mobile-nav';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl tracking-tight hidden sm:block">
          Brotherhood
        </Link>
        <Link href="/" className="font-bold text-lg tracking-tight sm:hidden">
          B
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/about" className="text-sm hover:text-accent transition-colors">
            About
          </Link>
          <Link href="/players" className="text-sm hover:text-accent transition-colors">
            Players
          </Link>
          <Link href="/matches" className="text-sm hover:text-accent transition-colors">
            Matches
          </Link>
          <Link href="/blog" className="text-sm hover:text-accent transition-colors">
            Blog
          </Link>
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <ThemeToggle />
          {user ? (
            <div className="hidden md:flex items-center gap-4">
              {user.role === 'admin' || user.role === 'moderator' ? (
                <Button variant="outline" size="sm" asChild>
                  <Link href="/admin">Admin</Link>
                </Button>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="sm"
                asChild
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Join</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
      <MobileNav />
    </header>
  );
}
