import { motion } from 'framer-motion'
import { Heart, Camera } from 'lucide-react'

const memories = [
  {
    image: '/birthday-surprise/images/photo1.jpeg',
    title: 'Your Beautiful Smile',
    description: 'Never stop smiling. It makes everything brighter.',
    rotate: -3
  },
  {
    image: '/birthday-surprise/images/photo2.jpeg',
    title: 'Beautiful Moments',
    description: 'Some moments deserve to be remembered forever.',
    rotate: 3
  },
  {
    image: '/birthday-surprise/images/photo3.jpeg',
    title: 'Simply Special',
    description: 'You are one of those people who make life beautiful.',
    rotate: -2
  }
]

function Memories() {
  return (
    <section className="memories-section" id="memories">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Camera size={30} />
        <p className="small-heading">A FEW LITTLE MEMORIES</p>

        <h2>
          Moments That
          <br />
          <span>Make You Special</span>
        </h2>

        <p>Some pictures, some memories, and lots of happiness.</p>
      </motion.div>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <motion.div
            className="memory-card"
            key={memory.image}
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: memory.rotate
            }}
            whileHover={{
              scale: 1.04,
              rotate: 0
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.2
            }}
          >
            <div className="memory-image">
              <img
                src={memory.image}
                alt={memory.title}
                loading="lazy"
              />
            </div>

            <div className="memory-content">
              <Heart size={17} fill="#e88eac" color="#e88eac" />

              <h3>{memory.title}</h3>

              <p>{memory.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="memory-footer">
        Every picture tells a little story ♡
      </p>
    </section>
  )
}

export default Memories