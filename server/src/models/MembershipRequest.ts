import mongoose, { Schema } from 'mongoose';
import { IMembershipRequest } from '../types';

const membershipRequestSchema = new Schema<IMembershipRequest>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
    },
    username: {
      type: String,
      required: true,
    },
    gamerTag: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    approvedBy: {
      type: String,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const MembershipRequest = mongoose.model<IMembershipRequest>('MembershipRequest', membershipRequestSchema);
