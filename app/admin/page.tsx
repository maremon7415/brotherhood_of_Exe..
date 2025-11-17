'use client';

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';
import { Users, Trophy, BookOpen, ImageIcon } from 'lucide-react';

const dashboardStats = [
  { label: 'Total Players', value: 48, icon: Users, change: '+3 this week' },
  { label: 'Matches Played', value: 156, icon: Trophy, change: '+12 this month' },
  { label: 'Blog Posts', value: 34, icon: BookOpen, change: '+5 new' },
  { label: 'Gallery Items', value: 287, icon: ImageIcon, change: '+42 new' },
];

const matchActivityData = [
  { name: 'Week 1', matches: 8, wins: 6 },
  { name: 'Week 2', matches: 12, wins: 9 },
  { name: 'Week 3', matches: 10, wins: 8 },
  { name: 'Week 4', matches: 15, wins: 13 },
  { name: 'Week 5', matches: 14, wins: 11 },
];

const playerStatsData = [
  { name: 'ShadowStrike', goals: 52, assists: 12 },
  { name: 'MidKing', goals: 18, assists: 24 },
  { name: 'VenomStrike', goals: 41, assists: 8 },
  { name: 'Orchestrator', goals: 12, assists: 28 },
];

export default function AdminDashboard() {
  return (
    <div className="flex-1 ml-64">
      <div className="p-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to the Brotherhood admin panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className="w-8 h-8 text-muted-foreground opacity-50" />
                </div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Match Activity Chart */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-6">Match Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={matchActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="matches"
                  stroke="var(--color-primary)"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="wins"
                  stroke="var(--color-accent)"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Players Performance */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-6">Top Players Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={playerStatsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="goals" fill="var(--color-primary)" />
                <Bar dataKey="assists" fill="var(--color-accent)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6 mt-6">
          <h3 className="font-bold text-lg mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New player registered', user: 'Phoenix_Master', time: '2 hours ago' },
              { action: 'Match completed', user: 'Championship Finals', time: '5 hours ago' },
              { action: 'Blog post published', user: 'Admin', time: '1 day ago' },
              { action: 'Gallery updated', user: 'Moderator', time: '2 days ago' },
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between pb-4 border-b border-border last:border-b-0 last:pb-0"
              >
                <div>
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
