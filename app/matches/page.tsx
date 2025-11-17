'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Calendar, MapPin, Trophy } from 'lucide-react';

interface Match {
  _id: string;
  title: string;
  homeTeam: string;
  awayTeam: string;
  scheduledDate: Date | string;
  venue?: string;
  status: 'scheduled' | 'live' | 'completed';
  homeScore?: number;
  awayScore?: number;
}

const mockMatches: Match[] = [
  {
    _id: '1',
    title: 'Championship Finals',
    homeTeam: 'Brotherhood',
    awayTeam: 'Phoenix Elite',
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'scheduled',
  },
  {
    _id: '2',
    title: 'Regional Qualifier',
    homeTeam: 'Brotherhood',
    awayTeam: 'Dragon Squad',
    scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'scheduled',
  },
  {
    _id: '3',
    title: 'Friendly Match',
    homeTeam: 'Brotherhood',
    awayTeam: 'Alpha Team',
    scheduledDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'completed',
    homeScore: 4,
    awayScore: 2,
  },
  {
    _id: '4',
    title: 'League Match - Week 5',
    homeTeam: 'Brotherhood',
    awayTeam: 'Titan Force',
    scheduledDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'completed',
    homeScore: 3,
    awayScore: 1,
  },
  {
    _id: '5',
    title: 'Playoff Semifinals',
    homeTeam: 'Brotherhood',
    awayTeam: 'Shadow Legends',
    scheduledDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    venue: 'Virtual Arena - EU Server',
    status: 'scheduled',
  },
];

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  live: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100 animate-pulse',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
};

export default function MatchesPage() {
  const [view, setView] = useState<'all' | 'upcoming' | 'results'>('all');
  const [search, setSearch] = useState('');

  const filteredMatches = useMemo(() => {
    let filtered = mockMatches;

    // Filter by view
    const now = new Date();
    if (view === 'upcoming') {
      filtered = filtered.filter((m) => new Date(m.scheduledDate) > now && m.status === 'scheduled');
    } else if (view === 'results') {
      filtered = filtered.filter((m) => m.status === 'completed');
    }

    // Filter by search
    if (search) {
      filtered = filtered.filter(
        (m) =>
          m.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
          m.awayTeam.toLowerCase().includes(search.toLowerCase()) ||
          m.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered.sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime());
  }, [view, search]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-4">Matches & Tournaments</h1>
          <p className="text-primary-foreground/80 text-lg">Track all Brotherhood competitions</p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search matches..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            {[
              { value: 'all', label: 'All Matches' },
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'results', label: 'Results' },
            ].map((filter) => (
              <Button
                key={filter.value}
                variant={view === filter.value ? 'default' : 'outline'}
                onClick={() => setView(filter.value as any)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Matches List */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {filteredMatches.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No matches found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMatches.map((match) => (
              <Link key={match._id} href={`/matches/${match._id}`}>
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow hover:border-primary/50">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {/* Match Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-bold">{match.title}</h3>
                        <span className={`text-xs font-semibold px-2 py-1 rounded capitalize ${statusColors[match.status]}`}>
                          {match.status}
                        </span>
                      </div>

                      {/* Teams */}
                      <div className="flex items-center gap-4 mb-3">
                        <div className="text-sm">
                          <p className="font-semibold">{match.homeTeam}</p>
                          <p className="text-muted-foreground text-xs">Home</p>
                        </div>
                        <div className="text-xs font-bold text-muted-foreground">vs</div>
                        <div className="text-sm">
                          <p className="font-semibold">{match.awayTeam}</p>
                          <p className="text-muted-foreground text-xs">Away</p>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {match.scheduledDate && (
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(match.scheduledDate).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        )}
                        {match.venue && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {match.venue}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Score */}
                    <div className="flex items-center justify-end gap-6">
                      {match.status === 'completed' ? (
                        <div className="text-right">
                          <div className="text-4xl font-bold text-primary">
                            {match.homeScore} - {match.awayScore}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Final Score</p>
                        </div>
                      ) : (
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Match Scheduled</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
