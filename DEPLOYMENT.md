# Brotherhood of Excellence - Deployment Guide

## Frontend Deployment (Vercel)

1. **Connect GitHub Repository**
   - Push code to GitHub
   - Connect repository to Vercel
   - Automatic deployments on push

2. **Environment Variables**
   - Add `NEXT_PUBLIC_API_URL` (your Express backend URL)
   - Add `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` for auth redirects

3. **Deploy**
   \`\`\`bash
   vercel deploy --prod
   \`\`\`

## Backend Deployment (Heroku/Railway/DigitalOcean)

1. **Database Setup**
   - Use MongoDB Atlas for production database
   - Create cluster and get connection string

2. **Environment Variables**
   \`\`\`
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your_production_secret
   NODE_ENV=production
   PORT=5000
   \`\`\`

3. **Deploy Express Server**
   - Deploy to Heroku: `git push heroku main`
   - Deploy to Railway: Connect GitHub repo
   - Deploy to DigitalOcean: Use App Platform

## Database

1. **MongoDB Atlas Setup**
   - Create account at mongodb.com/cloud
   - Create M0 cluster (free tier)
   - Generate connection string
   - Add connection string to backend `.env`

2. **Initial Setup**
   - Run migrations/scripts to create collections
   - Add initial admin user

## CI/CD Workflow

1. **Testing**
   - Add tests for API endpoints
   - Add tests for React components
   - Run tests on pull requests

2. **Staging**
   - Deploy PRs to staging environment
   - Verify before merging to main

3. **Production**
   - Automatic production deployment on main merge
   - Monitor error logs and performance

## Security Checklist

- [ ] Use HTTPS for all connections
- [ ] Set strong JWT secret (min 32 chars)
- [ ] Enable CORS only for your domain
- [ ] Use environment variables for secrets
- [ ] Keep dependencies updated
- [ ] Enable rate limiting on API
- [ ] Set up database backups
- [ ] Monitor for suspicious activity

## Performance Optimization

1. **Frontend**
   - Enable image optimization
   - Use lazy loading for components
   - Minify CSS/JS (Vercel does this automatically)

2. **Backend**
   - Add database indexing
   - Implement caching
   - Use CDN for static files
   - Monitor API response times

## Monitoring & Logging

1. **Frontend**
   - Use Vercel Analytics
   - Set up error tracking (Sentry)

2. **Backend**
   - Log API requests
   - Monitor database performance
   - Set up alerts for errors

## Backup & Recovery

1. **Database Backups**
   - MongoDB Atlas automatic backups (daily)
   - Export critical data weekly

2. **Code Backups**
   - GitHub maintains code history
   - Tag releases for easy rollback

## Support & Maintenance

- Regular dependency updates
- Security patches
- Performance monitoring
- Feature updates and improvements
