# Brotherhood of Excellence - Esports Club Website

A comprehensive fullstack web application for Brotherhood of Excellence esports club, specializing in competitive eFootball gaming.

## Features

### User Management
- Secure JWT-based authentication
- Role-based access control (Visitor, Member, Moderator, Admin)
- User profile management with approval workflow
- Membership registration system

### Core Pages
- **Home**: Latest news, featured players, upcoming matches
- **About**: Club history, mission, values, and achievements
- **Players**: Roster display with filtering by position, detailed player profiles with stats
- **Matches**: Match scheduling, results, detailed statistics and lineups
- **Tournaments**: Tournament listings with prize pools and team information
- **Blog**: News and announcements with category/tag filtering
- **Gallery**: Photo and video gallery with event tagging
- **Contact**: Contact form and business information

### Admin Dashboard
- Dashboard with key statistics and charts
- User management
- Player management
- Match and tournament management
- Blog post management
- Gallery management
- Approval workflow for membership and profile updates

### Design
- Modern black and white theme
- Light/dark mode toggle
- Fully responsive design (mobile-first)
- Smooth animations and transitions
- Professional esports aesthetic

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **State Management**: Context API + SWR
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Validation**: Mongoose schemas
- **Language**: TypeScript

## Installation

### Frontend Setup

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
\`\`\`

### Backend Setup

\`\`\`bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Run development server
npm run dev

# Build for production
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
brotherhood-esports/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard
│   ├── blog/              # Blog pages
│   ├── gallery/           # Gallery pages
│   ├── matches/           # Match pages
│   ├── players/           # Player pages
│   ├── tournaments/       # Tournament pages
│   ├── contact/           # Contact page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   └── api/               # API routes
├── components/
│   ├── admin/             # Admin components
│   ├── ui/                # shadcn/ui components
│   ├── header.tsx
│   ├── footer.tsx
│   ├── theme-toggle.tsx
│   └── ...
├── lib/
│   ├── auth-context.tsx   # Authentication context
│   ├── types.ts           # TypeScript types
│   └── utils.ts
├── server/                # Express backend
│   ├── src/
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   ├── config/        # Configuration
│   │   └── index.ts       # Entry point
│   └── package.json
└── public/                # Static assets

\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Players
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `POST /api/players` - Create player (admin)
- `PUT /api/players/:id` - Update player (admin)
- `DELETE /api/players/:id` - Delete player (admin)

### Matches
- `GET /api/matches` - Get all matches
- `GET /api/matches/:id` - Get match by ID
- `POST /api/matches` - Create match (admin)
- `PUT /api/matches/:id` - Update match (admin)

### Players Stats
- `GET /api/player-stats` - Get aggregated stats
- `GET /api/player-stats/:playerId` - Get stats for specific player

### More Routes
Tournaments, Blog Posts, Gallery Items, and User management endpoints available

## Environment Variables

### Frontend (.env.local)
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### Backend (.env)
\`\`\`
MONGODB_URI=mongodb://localhost:27017/brotherhood
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
\`\`\`

## Development

### Running Both Services

**Terminal 1 - Frontend:**
\`\`\`bash
npm run dev
\`\`\`

**Terminal 2 - Backend:**
\`\`\`bash
cd server
npm run dev
\`\`\`

Frontend runs on `http://localhost:3000`
Backend runs on `http://localhost:5000`

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive deployment instructions.

### Quick Deploy to Vercel (Frontend)
\`\`\`bash
vercel deploy --prod
\`\`\`

### Deploy Backend
Options include Heroku, Railway, DigitalOcean, or AWS

## Testing

\`\`\`bash
# Frontend tests
npm test

# Backend tests
cd server
npm test
\`\`\`

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Code review and merge

## License

© 2025 Brotherhood of Excellence. All rights reserved.

## Support

For issues or questions:
- Email: info@brotherhood.esports
- Contact form: /contact

## Future Enhancements

- [ ] Live match streaming integration
- [ ] Advanced player analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Community forum
- [ ] Sponsor management system
- [ ] Merchandise store
- [ ] Season management system
- [ ] Fantasy esports integration
- [ ] Advanced matchmaking system
- [ ] API documentation (Swagger/OpenAPI)
