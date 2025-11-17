'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit } from 'lucide-react';
import { Search } from 'lucide-react';

interface User {
  _id: string;
  username: string;
  email: string;
  role: 'visitor' | 'member' | 'moderator' | 'admin';
  gamerTag: string;
  createdAt: Date;
}

const mockUsers: User[] = [
  {
    _id: '1',
    username: 'ShadowStrike',
    email: 'shadow@example.com',
    role: 'member',
    gamerTag: 'ShadowStrike',
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
  },
  {
    _id: '2',
    username: 'MidKing',
    email: 'midking@example.com',
    role: 'member',
    gamerTag: 'MidKing',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
  },
  {
    _id: '3',
    username: 'AdminUser',
    email: 'admin@example.com',
    role: 'admin',
    gamerTag: 'AdminTag',
    createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  },
];

const roleColors: Record<string, string> = {
  admin: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
  moderator: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  member: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  visitor: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100',
};

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers);
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 ml-64">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Users Management</h1>
          <p className="text-muted-foreground">
            Total users: {users.length}
          </p>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Users Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-semibold">Username</th>
                  <th className="text-left p-4 font-semibold">Email</th>
                  <th className="text-left p-4 font-semibold">Gamer Tag</th>
                  <th className="text-left p-4 font-semibold">Role</th>
                  <th className="text-left p-4 font-semibold">Joined</th>
                  <th className="text-left p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="p-4">
                      <span className="font-medium">{user.username}</span>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {user.email}
                    </td>
                    <td className="p-4 text-sm">{user.gamerTag}</td>
                    <td className="p-4">
                      <Badge
                        className={`capitalize ${roleColors[user.role]}`}
                        variant="secondary"
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {user.createdAt.toLocaleDateString('en-US')}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
