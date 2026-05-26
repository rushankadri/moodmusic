import { createContext, useContext, useState, useEffect } from 'react';

const MoodContext = createContext();

export const useMood = () => useContext(MoodContext);

export const MoodProvider = ({ children }) => {
  const [currentMood, setCurrentMood] = useState(null); // String like 'happy', 'sad'
  const [moodPercentages, setMoodPercentages] = useState([]); // Array of { label: 'happy', score: 0.65 }
  const [moodHistory, setMoodHistory] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Load history from local storage
  useEffect(() => {
    const history = localStorage.getItem('moodHistory');
    if (history) {
      setMoodHistory(JSON.parse(history));
    }
  }, []);

  // Sync dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Sync mood to body for dynamic themes
  useEffect(() => {
    if (currentMood) {
      document.body.setAttribute('data-mood', currentMood);
    } else {
      document.body.removeAttribute('data-mood');
    }
  }, [currentMood]);

  const addMoodToHistory = (moodLabel) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      mood: moodLabel
    };
    const updatedHistory = [newEntry, ...moodHistory].slice(0, 50); // Keep last 50
    setMoodHistory(updatedHistory);
    localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const value = {
    currentMood,
    setCurrentMood,
    moodPercentages,
    setMoodPercentages,
    moodHistory,
    addMoodToHistory,
    isDarkMode,
    toggleDarkMode
  };

  return (
    <MoodContext.Provider value={value}>
      {children}
    </MoodContext.Provider>
  );
};
