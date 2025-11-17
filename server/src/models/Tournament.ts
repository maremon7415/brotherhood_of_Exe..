import mongoose, { Schema } from 'mongoose';
import { ITournament } from '../types';

const tournamentSchema = new Schema<ITournament>(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
    teams: [String],
    matches: [String],
    prizePool: String,
  },
  { timestamps: true }
);

export const Tournament = mongoose.model<ITournament>('Tournament', tournamentSchema);
