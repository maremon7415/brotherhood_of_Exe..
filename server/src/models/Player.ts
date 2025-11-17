import mongoose, { Schema } from 'mongoose';
import { IPlayer } from '../types';

const playerSchema = new Schema<IPlayer>(
  {
    userId: {
      type: String,
      required: true,
      ref: 'User',
    },
    gamerTag: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['striker', 'midfielder', 'defender', 'goalkeeper'],
      required: true,
    },
    jerseyNumber: {
      type: Number,
      required: true,
    },
    stats: {
      matches: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      goals: { type: Number, default: 0 },
      assists: { type: Number, default: 0 },
    },
    socialLinks: {
      twitter: String,
      instagram: String,
      twitch: String,
    },
  },
  { timestamps: true }
);

export const Player = mongoose.model<IPlayer>('Player', playerSchema);
