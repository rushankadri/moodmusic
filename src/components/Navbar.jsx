import { useMood } from '../context/MoodContext'
import { Link } from 'react-router-dom'
import { Moon, Sun, Music } from 'lucide-react'

export default function Navbar() {
  const { isDarkMode, toggleDarkMode } = useMood()

  return (
    <nav className="w-full z-50 py-4 px-6 flex justify-between items-center bg-white/10 dark:bg-black/10 backdrop-blur-md shadow-sm relative">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-accent-color text-white p-2 rounded-full">
          <Music className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </div>
        <span className="text-xl font-bold tracking-tight text-text-color">MoodTunes <span className="text-accent-color">AI</span></span>
      </Link>
      <div className="flex items-center gap-4">
        <Link 
          to="/login"
          className="text-text-color hover:text-accent-color font-semibold transition-colors"
        >
          Login
        </Link>
        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-text-color" /> : <Moon className="w-5 h-5 text-text-color" />}
        </button>
      </div>
    </nav>
  )
}
