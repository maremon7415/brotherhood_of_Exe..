'use client';

import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-balance mb-6">
            Brotherhood of Excellence
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Elite esports gaming club dominating eFootball. Join the movement.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            {user ? (
              <>
                <Button size="lg" asChild>
                  <Link href="/matches">View Matches</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/players">See Roster</Link>
                </Button>
              </>
            ) : (
              <>
                <Button size="lg" asChild>
                  <Link href="/signup">Join Now</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/about">Learn More</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Featured Players */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12">Featured Players</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card border border-border rounded-lg p-6">
              <div className="w-16 h-16 bg-muted rounded-full mb-4" />
              <h3 className="font-bold mb-2">Player {i}</h3>
              <p className="text-sm text-muted-foreground mb-4">Professional eFootball Player</p>
              <Link href="/players" className="text-sm font-medium hover:text-accent transition-colors">
                View Profile →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12">Upcoming Matches</h2>
        <div className="bg-card border border-border rounded-lg p-8">
          <p className="text-center text-muted-foreground mb-6">No matches scheduled yet</p>
          <div className="text-center">
            <Button variant="outline" asChild>
              <Link href="/matches">View All Matches</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
