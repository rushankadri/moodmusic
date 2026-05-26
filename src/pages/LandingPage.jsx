import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { useMood } from '../context/MoodContext'
import { useEffect } from 'react'

export default function LandingPage() {
  const navigate = useNavigate()
  const { setCurrentMood, setMoodPercentages } = useMood()

  // Reset mood when hitting landing page
  useEffect(() => {
    setCurrentMood(null)
    setMoodPercentages([])
  }, [setCurrentMood, setMoodPercentages])

  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center max-w-4xl mx-auto z-10 w-full h-full p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-accent-color to-purple-500">
          Music That Understands Your Feelings
        </h1>
      </motion.div>
      
      <motion.p 
        className="text-lg md:text-2xl text-text-color/70 mb-12 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Share how you're feeling and let AI find your vibe. 
        Experience a dynamic soundtrack tailored just for you.
      </motion.p>

      <motion.button
        onClick={() => navigate('/input')}
        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-accent-color font-sans rounded-full hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-color shadow-lg hover:shadow-accent-color/50"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="mr-2 text-lg">Start Journey</span>
        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </motion.button>
    </div>
  )
}
