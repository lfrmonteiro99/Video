// Simple hello world API endpoint
// Access at: https://your-app.vercel.app/api/hello

export default function handler(req, res) {
  res.status(200).json({ 
    message: 'Hello from Vercel!',
    timestamp: new Date().toISOString()
  });
}
