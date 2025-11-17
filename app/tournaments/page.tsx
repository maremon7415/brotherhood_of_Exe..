'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Trophy, Users, Calendar } from 'lucide-react';

interface Tournament {
  _id: string;
  name: string;
  description: string;
  startDate: Date | string;
  endDate: Date | string;
  status: 'upcoming' | 'ongoing' | 'completed';
  teams: number;
  prizePool: string;
}

const mockTournaments: Tournament[] = [
  {
    _id: '1',
    name: 'eFootball World Championship 2025',
    description: 'The ultimate global esports tournament featuring the best teams worldwide',
    startDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    status: 'upcoming',
    teams: 64,
    prizePool: '$500,000',
  },
  {
    _id: '2',
    name: 'European Regional Qualifier',
    description: 'Regional tournament to qualify for the world championship',
    startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    status: 'upcoming',
    teams: 32,
    prizePool: '$100,000',
  },
  {
    _id: '3',
    name: 'Brotherhood Invitational',
    description: 'Exclusive invitation-only tournament featuring elite teams',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    status: 'completed',
    teams: 16,
    prizePool: '$50,000',
  },
];

const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  ongoing: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
};

export default function TournamentsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-4">Tournaments</h1>
          <p className="text-primary-foreground/80 text-lg">Featured competitions and championships</p>
        </div>
      </section>

      {/* Tournaments Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTournaments.map((tournament) => (
            <Link key={tournament._id} href={`/tournaments/${tournament._id}`}>
              <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 border-b border-border">
                  <div className="flex items-start justify-between mb-3">
                    <Trophy className="w-8 h-8 text-primary" />
                    <span className={`text-xs font-semibold px-2 py-1 rounded capitalize ${statusColors[tournament.status]}`}>
                      {tournament.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold line-clamp-2">{tournament.name}</h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-2">{tournament.description}</p>

                  {/* Stats */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <div className="text-sm">
                        <p className="text-muted-foreground text-xs">Duration</p>
                        <p className="font-medium">
                          {new Date(tournament.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} -{' '}
                          {new Date(tournament.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <div className="text-sm">
                        <p className="text-muted-foreground text-xs">Teams</p>
                        <p className="font-medium">{tournament.teams} teams</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Trophy className="w-4 h-4 text-muted-foreground" />
                      <div className="text-sm">
                        <p className="text-muted-foreground text-xs">Prize Pool</p>
                        <p className="font-medium">{tournament.prizePool}</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
