'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Search } from 'lucide-react';

interface Player {
  _id: string;
  gamerTag: string;
  role: string;
  jerseyNumber: number;
  stats: {
    matches: number;
    wins: number;
    goals: number;
    assists: number;
  };
}

const mockPlayers: Player[] = [
  {
    _id: '1',
    gamerTag: 'ShadowStrike',
    role: 'striker',
    jerseyNumber: 10,
    stats: { matches: 45, wins: 38, goals: 52, assists: 12 },
  },
  {
    _id: '2',
    gamerTag: 'MidKing',
    role: 'midfielder',
    jerseyNumber: 7,
    stats: { matches: 42, wins: 35, goals: 18, assists: 24 },
  },
  {
    _id: '3',
    gamerTag: 'DefenseWall',
    role: 'defender',
    jerseyNumber: 4,
    stats: { matches: 48, wins: 40, goals: 2, assists: 3 },
  },
  {
    _id: '4',
    gamerTag: 'IceKeeper',
    role: 'goalkeeper',
    jerseyNumber: 1,
    stats: { matches: 48, wins: 40, goals: 0, assists: 0 },
  },
  {
    _id: '5',
    gamerTag: 'VenomStrike',
    role: 'striker',
    jerseyNumber: 9,
    stats: { matches: 38, wins: 32, goals: 41, assists: 8 },
  },
  {
    _id: '6',
    gamerTag: 'Orchestrator',
    role: 'midfielder',
    jerseyNumber: 6,
    stats: { matches: 40, wins: 34, goals: 12, assists: 28 },
  },
];

const roleColors: Record<string, string> = {
  striker: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  midfielder: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  defender: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  goalkeeper: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
};

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>(mockPlayers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    let filtered = mockPlayers;

    if (search) {
      filtered = filtered.filter((p) =>
        p.gamerTag.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter((p) => p.role === roleFilter);
    }

    setPlayers(filtered);
  }, [search, roleFilter]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-foreground mb-4">Player Roster</h1>
          <p className="text-primary-foreground/80 text-lg">
            Meet the elite athletes of Brotherhood of Excellence
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search players..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'striker', 'midfielder', 'defender', 'goalkeeper'].map((role) => (
              <Button
                key={role}
                variant={roleFilter === role ? 'default' : 'outline'}
                size="sm"
                onClick={() => setRoleFilter(role)}
                className="capitalize"
              >
                {role}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Player Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <Link key={player._id} href={`/players/${player._id}`}>
              <div className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                {/* Player Avatar */}
                <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    #{player.jerseyNumber}
                  </div>
                </div>

                {/* Player Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {player.gamerTag}
                      </h3>
                      <div className="flex gap-2 mt-2">
                        <span className={`text-xs font-semibold px-2 py-1 rounded capitalize ${roleColors[player.role]}`}>
                          {player.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Matches</p>
                      <p className="font-bold">{player.stats.matches}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Wins</p>
                      <p className="font-bold">{player.stats.wins}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Goals</p>
                      <p className="font-bold">{player.stats.goals}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Assists</p>
                      <p className="font-bold">{player.stats.assists}</p>
                    </div>
                  </div>

                  {/* Win Rate */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-1">Win Rate</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{
                            width: `${(player.stats.wins / player.stats.matches) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm font-semibold">
                        {Math.round((player.stats.wins / player.stats.matches) * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {players.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No players found</p>
          </div>
        )}
      </section>
    </div>
  );
}
