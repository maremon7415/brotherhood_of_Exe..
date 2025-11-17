'use client';

import { Mail, Twitter, Instagram, Twitch, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Mock player data
const mockPlayerDetails: Record<string, any> = {
  '1': {
    gamerTag: 'ShadowStrike',
    role: 'striker',
    jerseyNumber: 10,
    bio: 'Elite striker with exceptional finishing skills. Known for clinical decision-making under pressure.',
    stats: { matches: 45, wins: 38, goals: 52, assists: 12 },
    seasonStats: [
      { period: 'Weekly', goals: 5, assists: 1, rating: 8.5 },
      { period: 'Monthly', goals: 18, assists: 4, rating: 8.3 },
      { period: 'Seasonal', goals: 52, assists: 12, rating: 8.1 },
    ],
    socialLinks: {
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      twitch: 'https://twitch.tv',
    },
  },
};

const roleColors: Record<string, string> = {
  striker: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  midfielder: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  defender: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  goalkeeper: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
};

export default function PlayerDetailPage() {
  const params = useParams();
  const playerId = params.id as string;
  const player = mockPlayerDetails[playerId] || mockPlayerDetails['1'];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/players">
            <ArrowLeft className="w-4 h-4" />
            Back to Roster
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
                <span className="text-8xl font-bold text-primary-foreground">#{player.jerseyNumber}</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h1 className="text-5xl font-bold">{player.gamerTag}</h1>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full capitalize ${roleColors[player.role]}`}>
                  {player.role}
                </span>
              </div>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl">{player.bio}</p>

              {/* Stats Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Matches', value: player.stats.matches },
                  { label: 'Wins', value: player.stats.wins },
                  { label: 'Goals', value: player.stats.goals },
                  { label: 'Assists', value: player.stats.assists },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Stats */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Performance Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {player.seasonStats.map((stat: any) => (
            <div key={stat.period} className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-6">{stat.period}</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Goals</span>
                    <span className="font-bold">{stat.goals}</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: `${(stat.goals / 60) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Assists</span>
                    <span className="font-bold">{stat.assists}</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${(stat.assists / 30) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Rating</span>
                    <span className="font-bold">{stat.rating}/10</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: `${(stat.rating / 10) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Links */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Connect</h2>
        <div className="flex gap-4 flex-wrap">
          {player.socialLinks?.twitter && (
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href={player.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                <Twitter className="w-5 h-5" />
                Twitter
              </a>
            </Button>
          )}
          {player.socialLinks?.instagram && (
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href={player.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </Button>
          )}
          {player.socialLinks?.twitch && (
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href={player.socialLinks.twitch} target="_blank" rel="noopener noreferrer">
                <Twitch className="w-5 h-5" />
                Twitch
              </a>
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
