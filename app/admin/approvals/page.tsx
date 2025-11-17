'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';

interface ApprovalRequest {
  _id: string;
  type: 'profile_update' | 'membership';
  username: string;
  gamerTag: string;
  email: string;
  details: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: Date;
}

const mockApprovals: ApprovalRequest[] = [
  {
    _id: '1',
    type: 'profile_update',
    username: 'ShadowStrike',
    gamerTag: 'NewTag_Shadow',
    email: 'shadow@example.com',
    details: 'Changed gamer tag from ShadowStrike to NewTag_Shadow. Updated bio and added Twitch link.',
    status: 'pending',
    requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    _id: '2',
    type: 'membership',
    username: 'NewPlayer123',
    gamerTag: 'EliteGamer',
    email: 'newplayer@example.com',
    details: 'New membership request from passionate eFootball player with competitive experience.',
    status: 'pending',
    requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    _id: '3',
    type: 'profile_update',
    username: 'MidKing',
    gamerTag: 'MidKing',
    email: 'midking@example.com',
    details: 'Requested role change from midfielder to striker.',
    status: 'pending',
    requestedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
];

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState(mockApprovals);

  const handleApprove = (id: string) => {
    setApprovals(
      approvals.map((a) =>
        a._id === id ? { ...a, status: 'approved' as const } : a
      )
    );
  };

  const handleReject = (id: string) => {
    setApprovals(
      approvals.map((a) =>
        a._id === id ? { ...a, status: 'rejected' as const } : a
      )
    );
  };

  const pendingApprovals = approvals.filter((a) => a.status === 'pending');

  return (
    <div className="flex-1 ml-64">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Approval Requests</h1>
          <p className="text-muted-foreground">
            {pendingApprovals.length} pending request(s)
          </p>
        </div>

        {/* Approvals List */}
        <div className="space-y-4">
          {approvals.map((approval) => (
            <Card
              key={approval._id}
              className={`p-6 ${
                approval.status !== 'pending' ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-bold text-lg">{approval.username}</h3>
                    <Badge variant="outline" className="capitalize">
                      {approval.type.replace('_', ' ')}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className={`capitalize ${
                        approval.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
                          : approval.status === 'approved'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
                      }`}
                    >
                      {approval.status}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <p className="text-muted-foreground">
                      <span className="font-semibold">Email:</span> {approval.email}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold">Gamer Tag:</span> {approval.gamerTag}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-semibold">Details:</span> {approval.details}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Requested{' '}
                      {approval.requestedAt.toLocaleString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {approval.status === 'pending' && (
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => handleApprove(approval._id)}
                      className="gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleReject(approval._id)}
                      className="gap-2"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}

          {pendingApprovals.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No pending approval requests
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
