import { motion } from 'framer-motion'
import { useMood } from '../context/MoodContext'

export default function Visualizer({ isPlaying }) {
  const { currentMood } = useMood()
  
  const barCount = 12
  const bars = Array.from({ length: barCount })

  return (
    <div className="flex items-end justify-center h-24 gap-1 md:gap-2 mb-8">
      {bars.map((_, i) => {
        // Different moods can have different base heights or animation speeds
        const isSad = currentMood === 'sad'
        const isFast = currentMood === 'motivated' || currentMood === 'excited'
        
        return (
          <motion.div
            key={i}
            className="w-2 md:w-3 bg-accent-color rounded-t-sm"
            initial={{ height: '10%' }}
            animate={{ 
              height: isPlaying ? ['20%', `${Math.random() * 60 + 40}%`, '20%'] : '10%' 
            }}
            transition={{
              duration: isPlaying ? (isFast ? 0.3 : isSad ? 1.2 : 0.6) : 0.5,
              repeat: isPlaying ? Infinity : 0,
              delay: isPlaying ? Math.random() * 0.5 : 0,
              ease: "easeInOut"
            }}
          />
        )
      })}
    </div>
  )
}
