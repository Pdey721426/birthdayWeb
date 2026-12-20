import { motion } from 'framer-motion'
import { Heart, Stars } from 'lucide-react'

function BirthdayMessage() {
  return (
    <section className="message-section">
      <motion.div
        className="message-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Stars className="message-star" size={30} />

        <p className="small-heading">A MESSAGE FROM MY HEART</p>

        <h2>
          Happy Birthday,
          <br />
          <span>Tanuja! ♡</span>
        </h2>

        <div className="message-divider">
          <span>♡</span>
        </div>

        <p className="birthday-letter">
          On your special day, I just want to wish you
          endless happiness, beautiful memories, and
          countless reasons to smile.

          <br /><br />

          May every dream you hold close to your heart
          slowly turn into reality. May life surprise you
          with beautiful opportunities, genuine people,
          and moments that make you feel truly loved.

          <br /><br />

          Never change the beautiful person you are.
          Keep shining, keep smiling, and never forget
          how special you are.

          <br /><br />

          You deserve all the happiness in this world.
          Wishing you a magical birthday and an even
          more beautiful year ahead!
        </p>

        <div className="message-signature">
          <Heart size={18} fill="currentColor" />
          <span>With lots of love</span>
        </div>
      </motion.div>
    </section>
  )
}

export default BirthdayMessage