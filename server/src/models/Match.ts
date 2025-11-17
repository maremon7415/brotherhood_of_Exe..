import mongoose, { Schema } from 'mongoose';
import { IMatch } from '../types';

const matchSchema = new Schema<IMatch>(
  {
    title: {
      type: String,
      required: true,
    },
    homeTeam: {
      type: String,
      required: true,
    },
    awayTeam: {
      type: String,
      required: true,
    },
    scheduledDate: {
      type: Date,
      required: true,
    },
    venue: String,
    status: {
      type: String,
      enum: ['scheduled', 'live', 'completed'],
      default: 'scheduled',
    },
    homeScore: Number,
    awayScore: Number,
    players: [String],
    stats: {
      totalGoals: Number,
      totalAssists: Number,
    },
  },
  { timestamps: true }
);

export const Match = mongoose.model<IMatch>('Match', matchSchema);
