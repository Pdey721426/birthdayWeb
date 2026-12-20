import { motion } from 'framer-motion'
import { Heart, Sparkles, Gift } from 'lucide-react'

function Welcome({ onStart }) {
  return (
    <section className="welcome-section">
      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="welcome-icon"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Gift size={38} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="sparkle-icon" size={24} />
        </motion.div>

        <p className="small-heading">A LITTLE SURPRISE FOR YOU</p>

        <h1>
        Tanuja <span className="text-[20px !important] ml-4">(Kochi)</span>,
          <br />
          <span>It's Your Day!</span>
        </h1>

        <p className="welcome-description">
          Someone special deserves something special.
        </p>

        <div className="heart-decoration">
          <Heart fill="currentColor" size={17} />
          <Heart fill="currentColor" size={25} />
          <Heart fill="currentColor" size={17} />
        </div>

        <button className="primary-button" onClick={onStart}>
          Open Your Surprise
          <span>→</span>
        </button>

        <p className="bottom-note">
          Made with lots of love ♡
        </p>
      </motion.div>
    </section>
  )
}

export default Welcome