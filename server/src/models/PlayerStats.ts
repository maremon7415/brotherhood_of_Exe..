import mongoose, { Schema } from 'mongoose';
import { IPlayerStats } from '../types';

const playerStatsSchema = new Schema<IPlayerStats>(
  {
    playerId: {
      type: String,
      required: true,
      ref: 'Player',
    },
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'seasonal'],
      required: true,
    },
    periodDate: {
      type: Date,
      required: true,
    },
    stats: {
      matchesPlayed: { type: Number, default: 0 },
      goals: { type: Number, default: 0 },
      assists: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      averageRating: Number,
    },
  },
  { timestamps: true }
);

export const PlayerStats = mongoose.model<IPlayerStats>('PlayerStats', playerStatsSchema);
