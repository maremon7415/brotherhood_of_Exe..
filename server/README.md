# Brotherhood of Excellence - Backend Server

Express.js backend for the esports gaming club website.

## Setup

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Create `.env` file from `.env.example` and configure:
\`\`\`
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
\`\`\`

3. Run development server:
\`\`\`bash
npm run dev
\`\`\`

4. Build for production:
\`\`\`bash
npm run build
npm start
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Players
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `POST /api/players` - Create player (admin only)
- `PUT /api/players/:id` - Update player (admin only)
- `DELETE /api/players/:id` - Delete player (admin only)

### Matches
- `GET /api/matches` - Get all matches
- `GET /api/matches/:id` - Get match by ID
- `POST /api/matches` - Create match (admin only)
- `PUT /api/matches/:id` - Update match (admin only)

## Database Schema

### Users
- Email, password (hashed), username, role, gamerTag
- Profile fields: avatar, bio, profilePending

### Players
- Reference to User, gamerTag, position, jerseyNumber
- Stats: matches, wins, losses, goals, assists
- Social links: twitter, instagram, twitch

### Matches
- Title, homeTeam, awayTeam, scheduledDate, venue
- Status: scheduled, live, completed
- Scores and player stats

### More Collections
- Tournaments, BlogPosts, GalleryItems, PlayerStats, MembershipRequests
