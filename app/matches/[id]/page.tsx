'use client';

import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';

interface MatchDetail {
  title: string;
  homeTeam: string;
  awayTeam: string;
  scheduledDate: Date | string;
  venue: string;
  status: 'scheduled' | 'live' | 'completed';
  homeScore?: number;
  awayScore?: number;
  description: string;
  stats?: {
    homeTeamStats: { possession: number; shots: number; shotsOnTarget: number };
    awayTeamStats: { possession: number; shots: number; shotsOnTarget: number };
  };
  lineups?: {
    home: string[];
    away: string[];
  };
}

const mockMatchDetails: Record<string, MatchDetail> = {
  '1': {
    title: 'Championship Finals',
    homeTeam: 'Brotherhood',
    awayTeam: 'Phoenix Elite',
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'scheduled',
    description: 'The ultimate championship match to determine the best eFootball team of the season.',
    lineups: {
      home: ['ShadowStrike', 'MidKing', 'DefenseWall', 'IceKeeper'],
      away: ['PhoenixFire', 'ElitePass', 'SteelDefense', 'TitanKeep'],
    },
  },
  '3': {
    title: 'Friendly Match',
    homeTeam: 'Brotherhood',
    awayTeam: 'Alpha Team',
    scheduledDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'completed',
    homeScore: 4,
    awayScore: 2,
    description: 'Friendly match to test new strategies and player combinations.',
    stats: {
      homeTeamStats: { possession: 62, shots: 18, shotsOnTarget: 8 },
      awayTeamStats: { possession: 38, shots: 10, shotsOnTarget: 4 },
    },
    lineups: {
      home: ['ShadowStrike', 'MidKing', 'DefenseWall', 'IceKeeper'],
      away: ['AlphaStrike', 'AlphaPass', 'AlphaDefense', 'AlphaKeep'],
    },
  },
};

export default function MatchDetailPage() {
  const params = useParams();
  const matchId = params.id as string;
  const match = mockMatchDetails[matchId] || mockMatchDetails['1'];

  const isCompleted = match.status === 'completed';

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/matches">
            <ArrowLeft className="w-4 h-4" />
            Back to Matches
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <p className="text-sm font-semibold text-primary uppercase mb-2">{match.title}</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {match.homeTeam} vs {match.awayTeam}
            </h1>

            <div className="flex flex-wrap gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {new Date(match.scheduledDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                {match.venue}
              </div>
            </div>

            {/* Score Display */}
            {isCompleted && (
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="flex items-center justify-center gap-8">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">{match.homeTeam}</p>
                    <p className="text-6xl font-bold text-primary">{match.homeScore}</p>
                  </div>
                  <div className="text-2xl font-bold text-muted-foreground">-</div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">{match.awayTeam}</p>
                    <p className="text-6xl font-bold text-primary">{match.awayScore}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Match Stats */}
      {match.stats && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-8">Match Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Home Team Stats */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-6">{match.homeTeam}</h3>
              <div className="space-y-4">
                {[
                  { label: 'Possession', value: match.stats.homeTeamStats.possession },
                  { label: 'Shots', value: match.stats.homeTeamStats.shots },
                  { label: 'Shots on Target', value: match.stats.homeTeamStats.shotsOnTarget },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className="font-semibold">{stat.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${stat.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Away Team Stats */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-6">{match.awayTeam}</h3>
              <div className="space-y-4">
                {[
                  { label: 'Possession', value: match.stats.awayTeamStats.possession },
                  { label: 'Shots', value: match.stats.awayTeamStats.shots },
                  { label: 'Shots on Target', value: match.stats.awayTeamStats.shotsOnTarget },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className="font-semibold">{stat.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${stat.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lineups */}
      {match.lineups && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-8">Lineups</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Home Lineup */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-6">{match.homeTeam}</h3>
              <ul className="space-y-3">
                {match.lineups.home.map((player, idx) => (
                  <li key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium">{player}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Away Lineup */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-6">{match.awayTeam}</h3>
              <ul className="space-y-3">
                {match.lineups.away.map((player, idx) => (
                  <li key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </div>
                    <span className="font-medium">{player}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Description */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-6">About This Match</h2>
        <div className="bg-card border border-border rounded-lg p-8">
          <p className="text-muted-foreground leading-relaxed">{match.description}</p>
        </div>
      </section>
    </div>
  );
}
