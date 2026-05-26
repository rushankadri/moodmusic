import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Shuffle, History } from 'lucide-react'
import { useMood } from '../context/MoodContext'

// Curated Spotify Playlists for each mood
const spotifyPlaylistsDb = {
  happy: [
    { id: '37i9dQZF1DXdPec7aLNfkB', title: 'Happy Hits!' },
    { id: '37i9dQZF1DX9XIFQuFvzM4', title: 'Feelin\' Good' }
  ],
  sad: [
    { id: '37i9dQZF1DX3YSRoSdA634', title: 'Life Sucks' },
    { id: '37i9dQZF1DX7qK8ma5wgG1', title: 'Sad Songs' }
  ],
  relaxed: [
    { id: '37i9dQZF1DWZqd5JICZI0u', title: 'Peaceful Piano' },
    { id: '37i9dQZF1DWYcDQ1hSjOpY', title: 'Deep Focus' }
  ],
  motivated: [
    { id: '37i9dQZF1DX76Wlfdnj7AP', title: 'Beast Mode' },
    { id: '37i9dQZF1DX4eRPd9fL11K', title: 'Motivation Mix' }
  ],
  romantic: [
    { id: '37i9dQZF1DX7rOY2tZUw1k', title: 'Timeless Love Songs' },
    { id: '37i9dQZF1DX50QitC6Oqtw', title: 'Love Pop' }
  ],
  sleepy: [
    { id: '37i9dQZF1DWZd79rJ6a7lp', title: 'Sleep' },
    { id: '37i9dQZF1DX8ymr6UES7vc', title: 'Rain Sounds' }
  ],
  excited: [
    { id: '37i9dQZF1DXaXB8fQg7xif', title: 'Dance Party' },
    { id: '37i9dQZF1DX0BcQWzuB7ZO', title: 'Dance Hits' }
  ],
  stressed: [
    { id: '37i9dQZF1DWXe9gFZP0gtP', title: 'Stress Relief' },
    { id: '37i9dQZF1DX3Ogo9pFvBkY', title: 'Ambient Relaxation' }
  ]
}

export default function RecommendationsPage() {
  const { currentMood, moodHistory, isDarkMode } = useMood()
  const navigate = useNavigate()
  
  const [showHistory, setShowHistory] = useState(false)

  const moodKey = currentMood || 'relaxed'
  let playlists = spotifyPlaylistsDb[moodKey] || spotifyPlaylistsDb['relaxed']

  return (
    <div className="w-full h-full p-4 flex flex-col pt-8 pb-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold capitalize bg-clip-text text-transparent bg-gradient-to-r from-accent-color to-purple-500 pb-2">
            {currentMood || 'Your'} Vibes
          </h2>
          <p className="text-text-color/70 mt-2 text-lg">Spotify playlists curated for your current emotion.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => navigate('/input')}
            className="p-3 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 rounded-full transition-colors tooltip shadow-sm"
            title="Surprise Me"
          >
            <Shuffle className="w-5 h-5 text-text-color" />
          </button>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="p-3 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 rounded-full transition-colors tooltip shadow-sm"
            title="Mood History"
          >
            <History className="w-5 h-5 text-text-color" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative max-w-5xl mx-auto w-full">
        {playlists.map((playlist, idx) => (
          <motion.div
            key={playlist.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            className="w-full flex justify-center"
          >
            <iframe
              title={`Spotify Playlist - ${playlist.title}`}
              style={{ borderRadius: '12px' }}
              src={`https://open.spotify.com/embed/playlist/${playlist.id}?utm_source=generator&theme=${isDarkMode ? '0' : '1'}`}
              width="100%"
              height="352"
              frameBorder="0"
              allowFullScreen=""
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="shadow-2xl border border-white/10 dark:border-white/5"
            ></iframe>
          </motion.div>
        ))}
      </div>

      {showHistory && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-24 right-4 bg-white/90 dark:bg-black/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20 z-50 w-80 max-h-96 overflow-y-auto"
        >
          <h3 className="text-xl font-bold mb-4">Mood History</h3>
          {moodHistory.length === 0 ? (
            <p className="text-text-color/70">No history yet.</p>
          ) : (
            <div className="space-y-3">
              {moodHistory.map(entry => (
                <div key={entry.id} className="flex justify-between items-center text-sm border-b border-text-color/10 pb-2">
                  <span className="text-text-color/70">
                    {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="font-medium bg-accent-color/20 px-2 py-1 rounded capitalize">
                    {entry.mood}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
