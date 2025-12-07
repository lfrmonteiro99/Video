// Save playlist API endpoint
// Access at: https://your-app.vercel.app/api/save-playlist

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get data from request body
    const { name, songs } = req.body;

    // Validate data
    if (!name || !songs) {
      return res.status(400).json({ error: 'Missing name or songs' });
    }

    // Here you would normally save to a database
    // For now, we'll just echo it back
    console.log('Saving playlist:', { name, songs });

    // Return success
    res.status(200).json({ 
      success: true,
      message: 'Playlist saved!',
      playlist: {
        name,
        songCount: songs.length,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
}
