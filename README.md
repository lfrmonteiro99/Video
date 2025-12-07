# Vercel Serverless Functions Example

This is a simple example showing how to use Vercel serverless functions with a web app.

## Project Structure

```
vercel-example/
├── index.html              # Frontend (your web app)
├── vercel.json            # Vercel configuration
└── api/                   # Serverless functions
    ├── hello.js           # Simple GET endpoint
    └── save-playlist.js   # POST endpoint example
```

## How It Works

### Serverless Functions

Any `.js` file in the `/api` folder becomes an API endpoint:

- `api/hello.js` → Available at `/api/hello`
- `api/save-playlist.js` → Available at `/api/save-playlist`

### Example Function

```javascript
// api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello!' });
}
```

### Calling from Frontend

```javascript
// From your HTML/JavaScript
const response = await fetch('/api/hello');
const data = await response.json();
console.log(data); // { message: 'Hello!' }
```

## Deploying to Vercel from Android

### Method 1: Via GitHub (Easiest)

1. **Upload to GitHub:**
   - Go to github.com on your phone
   - Create new repository
   - Upload all these files

2. **Deploy on Vercel:**
   - Go to vercel.com on your phone
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Your app is live with working API endpoints

### Method 2: Vercel CLI (if you have Termux)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

## Testing Your Deployment

Once deployed, your app will be available at:
`https://your-project-name.vercel.app`

Test the APIs:
- `https://your-project-name.vercel.app/api/hello`
- `https://your-project-name.vercel.app/api/save-playlist` (POST)

## Next Steps

### Add Database
Connect to a database for persistent storage:
- **Vercel Postgres** (built-in)
- **MongoDB Atlas** (free tier)
- **PlanetScale** (MySQL)
- **Supabase** (PostgreSQL)

Example with environment variables:
```javascript
// api/save-to-db.js
export default async function handler(req, res) {
  const dbUrl = process.env.DATABASE_URL;
  // Connect and save...
}
```

Add environment variables in Vercel dashboard:
Settings → Environment Variables

### Add Authentication
Use services like:
- **Auth0**
- **Clerk**
- **NextAuth.js**

### Add More Features
- File uploads
- Image processing
- Email sending
- Payment processing
- And more!

## Managing from Android

**Vercel Dashboard (vercel.com):**
- ✅ Works great on mobile browser
- View deployments
- Check logs
- Manage settings
- Add environment variables

**Auto-deployments:**
- Push to GitHub
- Vercel automatically deploys
- No manual action needed!

## Resources

- [Vercel Docs](https://vercel.com/docs)
- [Serverless Functions](https://vercel.com/docs/functions)
- [Environment Variables](https://vercel.com/docs/environment-variables)

## Tips

1. **Free Tier Limits:**
   - 100GB bandwidth/month
   - 100 hours serverless execution/month
   - Unlimited API requests
   - More than enough for most projects!

2. **Function Timeout:**
   - Free tier: 10 seconds max
   - Pro tier: 60 seconds max

3. **Best Practices:**
   - Keep functions small and focused
   - Use environment variables for secrets
   - Add error handling
   - Log important events

## Example Use Cases

- Save user data
- Process forms
- Send emails
- Image resizing
- API proxy (avoid CORS)
- Webhooks
- Scheduled tasks (cron jobs)
