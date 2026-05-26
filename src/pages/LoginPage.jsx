import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Mock login logic
    navigate('/')
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 w-full h-full">
      <motion.div 
        className="w-full max-w-md mx-auto bg-white/50 dark:bg-black/20 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-white/10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-text-color tracking-tight mb-2">Welcome Back</h2>
          <p className="text-text-color/70">Sign in to sync your mood history.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-text-color/80">Email</label>
            <input 
              type="email" 
              required
              className="w-full bg-white/40 dark:bg-black/40 border border-white/30 dark:border-white/10 focus:border-accent-color rounded-xl px-4 py-3 outline-none transition-colors"
              placeholder="you@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-text-color/80">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-white/40 dark:bg-black/40 border border-white/30 dark:border-white/10 focus:border-accent-color rounded-xl px-4 py-3 outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          <motion.button
            type="submit"
            className="w-full flex justify-center items-center gap-2 bg-accent-color text-white py-3 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogIn className="w-5 h-5" />
            Sign In
          </motion.button>
        </form>
        
        <p className="text-center mt-6 text-sm text-text-color/70">
          Don't have an account? <a href="#" className="text-accent-color font-bold hover:underline">Sign up</a>
        </p>
      </motion.div>
    </div>
  )
}
