import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BackgroundEffects from './components/BackgroundEffects'
import LandingPage from './pages/LandingPage'
import EmotionInputPage from './pages/EmotionInputPage'
import RecommendationsPage from './pages/RecommendationsPage'
import LoginPage from './pages/LoginPage'

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col transition-colors duration-500">
      <BackgroundEffects />
      <Navbar />
      <main className="flex-grow z-10 flex flex-col relative w-full h-full max-w-7xl mx-auto px-4">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/input" element={<EmotionInputPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
