// User roles
export type UserRole = 'visitor' | 'member' | 'moderator' | 'admin';

// User interface
export interface IUser {
  _id: string;
  email: string;
  password: string; // hashed
  username: string;
  role: UserRole;
  gamerTag: string;
  avatar?: string;
  bio?: string;
  profilePending?: boolean; // awaiting admin approval
  createdAt: Date;
  updatedAt: Date;
}

// Player interface
export interface IPlayer {
  _id: string;
  userId: string; // reference to User
  gamerTag: string;
  role: 'striker' | 'midfielder' | 'defender' | 'goalkeeper';
  jerseyNumber: number;
  stats: {
    matches: number;
    wins: number;
    losses: number;
    goals: number;
    assists: number;
  };
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    twitch?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Match interface
export interface IMatch {
  _id: string;
  title: string;
  homeTeam: string;
  awayTeam: string;
  scheduledDate: Date;
  venue?: string;
  status: 'scheduled' | 'live' | 'completed';
  homeScore?: number;
  awayScore?: number;
  players?: string[]; // player IDs
  stats?: {
    totalGoals: number;
    totalAssists: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Tournament interface
export interface ITournament {
  _id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: 'upcoming' | 'ongoing' | 'completed';
  teams: string[];
  matches: string[]; // match IDs
  prizePool?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Blog Post interface
export interface IBlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  author: string; // user ID
  status: 'draft' | 'published';
  categories: string[];
  tags: string[];
  featuredImage?: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Gallery interface
export interface IGalleryItem {
  _id: string;
  title: string;
  description?: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  event?: string; // associated event/match
  uploadedBy: string; // user ID
  createdAt: Date;
  updatedAt: Date;
}

// Player Stats interface (for aggregation)
export interface IPlayerStats {
  _id: string;
  playerId: string;
  period: 'weekly' | 'monthly' | 'seasonal';
  periodDate: Date;
  stats: {
    matchesPlayed: number;
    goals: number;
    assists: number;
    wins: number;
    losses: number;
    averageRating?: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Membership Request interface
export interface IMembershipRequest {
  _id: string;
  email: string;
  username: string;
  gamerTag: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string; // admin user ID
  createdAt: Date;
  updatedAt: Date;
}
