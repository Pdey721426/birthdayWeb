import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import Welcome from './components/Welcome'
import Memories from './components/Memories'
import BirthdayMessage from './components/BirthdayMessage'
import FinalSurprise from './components/FinalSurprise'

import './App.css'

function App() {
  const [started, setStarted] = useState(false)

  return (
    <main>
      <div className="background-decoration">
        <span>♡</span>
        <span>✿</span>
        <span>♡</span>
        <span>✧</span>
        <span>♡</span>
      </div>

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="welcome"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
          >
            <Welcome onStart={() => setStarted(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="birthday"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Memories />
          <BirthdayMessage /> 
            <FinalSurprise />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App