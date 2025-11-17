'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-4 top-20 z-40"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 top-24 bg-background border-t border-border z-30">
          <nav className="flex flex-col p-4 space-y-2">
            <Link href="/about" className="px-4 py-2 hover:bg-muted rounded-lg">
              About
            </Link>
            <Link href="/players" className="px-4 py-2 hover:bg-muted rounded-lg">
              Players
            </Link>
            <Link href="/matches" className="px-4 py-2 hover:bg-muted rounded-lg">
              Matches
            </Link>
            <Link href="/blog" className="px-4 py-2 hover:bg-muted rounded-lg">
              Blog
            </Link>
            <Link href="/gallery" className="px-4 py-2 hover:bg-muted rounded-lg">
              Gallery
            </Link>
            <Link href="/contact" className="px-4 py-2 hover:bg-muted rounded-lg">
              Contact
            </Link>

            {user && (
              <>
                <div className="h-px bg-border my-2" />
                {user.role === 'admin' || user.role === 'moderator' ? (
                  <Link href="/admin" className="px-4 py-2 hover:bg-muted rounded-lg">
                    Admin Panel
                  </Link>
                ) : null}
                <Link href="/profile" className="px-4 py-2 hover:bg-muted rounded-lg">
                  Profile
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full justify-start"
                >
                  Logout
                </Button>
              </>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
