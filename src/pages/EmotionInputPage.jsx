import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useMood } from '../context/MoodContext'
import MoodMeter, { mapLabelToMood } from '../components/MoodMeter'

export default function EmotionInputPage() {
  const [text, setText] = useState('')
  const [isModelLoading, setIsModelLoading] = useState(true)
  const workerRef = useRef(null)
  const navigate = useNavigate()
  const { setCurrentMood, setMoodPercentages, addMoodToHistory } = useMood()
  
  // Debounce timeout ref
  const timeoutRef = useRef(null)

  useEffect(() => {
    // Initialize Web Worker
    workerRef.current = new Worker(new URL('../workers/moodWorker.js', import.meta.url), {
      type: 'module'
    })

    workerRef.current.addEventListener('message', (event) => {
      const { status, output } = event.data
      if (status === 'progress') {
        // Model loading
      } else if (status === 'complete') {
        setIsModelLoading(false)
        if (output && output.length > 0) {
          setMoodPercentages(output)
          const primaryMood = mapLabelToMood(output[0].label)
          setCurrentMood(primaryMood)
        }
      }
    })

    // To pre-load the model, send a dummy classification request
    workerRef.current.postMessage({ text: 'hello' })

    return () => {
      workerRef.current.terminate()
    }
  }, [setCurrentMood, setMoodPercentages])

  const handleTextChange = (e) => {
    const val = e.target.value
    setText(val)

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    if (val.trim().length > 2) {
      // Debounce the classification to not freeze/overwhelm
      timeoutRef.current = setTimeout(() => {
        if (workerRef.current && !isModelLoading) {
          workerRef.current.postMessage({ text: val })
        }
      }, 500)
    } else {
      setCurrentMood(null)
      setMoodPercentages([])
    }
  }

  const handleNext = () => {
    // add to history before moving
    // using the primary mood from context (or default if null)
    if (text.trim().length > 0) {
      addMoodToHistory(text)
    }
    navigate('/recommendations')
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 w-full h-full">
      <motion.div 
        className="w-full max-w-2xl mx-auto flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center text-text-color tracking-tight">
          How are you feeling today?
        </h2>
        
        <div className="relative w-full group">
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="I had a long day and I feel tired but happy..."
            className="w-full h-40 bg-white/20 dark:bg-black/20 backdrop-blur-lg border-2 border-transparent focus:border-accent-color rounded-3xl p-6 text-xl md:text-2xl outline-none resize-none shadow-lg placeholder:text-text-color/40 transition-colors"
            autoFocus
          />
          {isModelLoading && (
             <div className="absolute top-4 right-4 text-accent-color flex items-center gap-2 bg-white/50 dark:bg-black/50 px-3 py-1 rounded-full text-sm font-semibold">
               <Loader2 className="w-4 h-4 animate-spin" />
               Loading AI Model...
             </div>
          )}
        </div>

        <MoodMeter />

        <motion.button
          onClick={handleNext}
          className="mt-10 flex items-center gap-2 bg-accent-color text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl disabled:opacity-50 disabled:hover:scale-100"
          disabled={!text.trim()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          See My Playlist
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  )
}
