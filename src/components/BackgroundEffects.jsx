import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useMood } from '../context/MoodContext'

export default function BackgroundEffects() {
  const { currentMood } = useMood()
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Generate particles based on mood
    const numParticles = currentMood === 'sad' || currentMood === 'relaxed' ? 50 : 20
    const newParticles = Array.from({ length: numParticles }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 2
    }))
    setParticles(newParticles)
  }, [currentMood])

  if (!currentMood) {
    // Default background (floating music notes or generic particles)
    return (
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-current"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            animate={{
              y: ['0%', '-50%', '0%'],
              x: ['0%', '20%', '0%'],
              opacity: [0.1, 0.5, 0.1]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    )
  }

  // Specific mood animations
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {currentMood === 'sad' && (
        <div className="absolute inset-0 opacity-40">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-0.5 h-4 bg-blue-400 rounded"
              style={{ left: `${p.x}%`, top: `-10%` }}
              animate={{ y: ['0vh', '110vh'] }}
              transition={{ duration: p.duration / 3, repeat: Infinity, delay: p.delay, ease: "linear" }}
            />
          ))}
        </div>
      )}
      
      {(currentMood === 'relaxed' || currentMood === 'sleepy') && (
        <div className="absolute inset-0 opacity-30">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size * 0.5, height: p.size * 0.5 }}
              animate={{ opacity: [0.1, 0.8, 0.1] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
            />
          ))}
        </div>
      )}

      {(currentMood === 'happy' || currentMood === 'excited' || currentMood === 'motivated') && (
        <div className="absolute inset-0 opacity-30">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{ 
                left: `${p.x}%`, 
                top: `${p.y}%`, 
                width: p.size * 2, 
                height: p.size * 2,
                backgroundColor: currentMood === 'motivated' ? '#f57c00' : '#fbc02d',
                boxShadow: `0 0 20px ${currentMood === 'motivated' ? '#f57c00' : '#fbc02d'}`
              }}
              animate={{ 
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                scale: [1, 1.5, 1],
                opacity: [0, 0.6, 0]
              }}
              transition={{ duration: p.duration * 0.5, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}

      {currentMood === 'romantic' && (
        <div className="absolute inset-0 opacity-20">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute text-pink-500"
              style={{ left: `${p.x}%`, top: `${p.y}%`, fontSize: p.size * 5 }}
              animate={{ 
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.6, 0.2]
              }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
            >
              ❤️
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
