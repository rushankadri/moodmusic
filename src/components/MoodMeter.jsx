import { motion } from 'framer-motion'
import { useMood } from '../context/MoodContext'

const moodEmojis = {
  happy: '😊',
  sad: '😔',
  angry: '😡',
  relaxed: '😌',
  motivated: '🔥',
  romantic: '💕',
  sleepy: '😴',
  excited: '🤩',
  stressed: '😣',
  neutral: '😐',
  joy: '😊',
  love: '💕',
  fear: '😨',
  surprise: '😲',
  sadness: '😔',
  anger: '😡'
}

// Map the emotion model labels to our app's core moods
export function mapLabelToMood(label) {
  const l = label.toLowerCase();
  if (['joy', 'happy', 'happiness', 'amusement', 'approval', 'caring'].includes(l)) return 'happy';
  if (['sadness', 'sad', 'grief', 'remorse', 'disappointment'].includes(l)) return 'sad';
  if (['anger', 'angry', 'annoyance', 'disapproval'].includes(l)) return 'angry';
  if (['love', 'romantic', 'admiration'].includes(l)) return 'romantic';
  if (['fear', 'nervousness', 'stressed'].includes(l)) return 'stressed';
  if (['surprise', 'excited', 'excitement', 'optimism'].includes(l)) return 'excited';
  if (['neutral', 'realization'].includes(l)) return 'relaxed';
  // fallback for things like motivated, sleepy
  if (l.includes('tired')) return 'sleepy';
  return 'relaxed'; // Default
}

export default function MoodMeter() {
  const { moodPercentages } = useMood()

  if (!moodPercentages || moodPercentages.length === 0) return null;

  return (
    <motion.div 
      className="w-full max-w-md mx-auto mt-8 bg-white/50 dark:bg-black/20 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20 dark:border-white/10"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-xl font-bold mb-4 text-center">Detected Emotions</h3>
      <div className="space-y-4">
        {moodPercentages.slice(0, 3).map((item, index) => {
          const appMood = mapLabelToMood(item.label)
          const emoji = moodEmojis[appMood] || '✨'
          const percentage = Math.round(item.score * 100)
          
          return (
            <div key={index} className="flex items-center gap-4">
              <span className="text-2xl w-8 text-center">{emoji}</span>
              <div className="flex-grow">
                <div className="flex justify-between mb-1">
                  <span className="font-medium capitalize">{appMood}</span>
                  <span className="font-bold text-accent-color">{percentage}%</span>
                </div>
                <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent-color rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
