import { useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Gift, Heart, Sparkles } from 'lucide-react'

function FinalSurprise() {
  const [celebrated, setCelebrated] = useState(false)
  const [candle, setCandle] = useState(true)

  const celebrate = () => {
    setCandle(false)
    setCelebrated(true)

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.65 },
      colors: ['#ff8fab', '#cdb4db', '#ffc8dd', '#fff0a8']
    })

    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { y: 0.6 }
      })
    }, 500)
  }

  return (
    <section className="final-section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Gift size={35} className="final-gift" />

        <p className="small-heading">ONE LAST LITTLE SURPRISE</p>

        <h2>
          Make A Wish
          <br />
          <span>And Blow The Candle!</span>
        </h2>

        <div className="cake-container">
          <div className="cake-top">
            <div className="cake-candle">
              {candle && (
                <motion.div
                  className="flame"
                  animate={{
                    scale: [1, 1.2, 0.9, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
              )}
              <div className="candle-stick" />
            </div>
          </div>

          <div className="cake-body">
            <div className="cake-cream">♡ ♡ ♡</div>
          </div>

          <div className="cake-base" />
        </div>

        {!celebrated ? (
          <button className="primary-button" onClick={celebrate}>
            Blow The Candle ✨
          </button>
        ) : (
          <motion.div
            className="celebration-message"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Sparkles size={25} />
            <h3>Yay! Happy Birthday! 🎂</h3>
            <p>May all your wishes come true!</p>
          </motion.div>
        )}

        <div className="final-footer">
          <Heart size={18} fill="currentColor" />
          <p>Stay happy. Stay beautiful. Keep shining.</p>
          <Heart size={18} fill="currentColor" />
        </div>
      </motion.div>
    </section>
  )
}

export default FinalSurprise