import { motion } from 'framer-motion'

const WORLD_EFFECTS = {
  'Green Meadows': {
    symbols: ['🍃', '🌿', '🍀'],
    opacity: 0.35
  },
  'Apple Forest': {
    symbols: ['🍂', '🍃', '🌳'],
    opacity: 0.3
  },
  'Desert Adventure': {
    symbols: ['✨', '☀️', '🌵'],
    opacity: 0.25
  },
  'Frozen Kingdom': {
    symbols: ['❄️', '❅', '✧'],
    opacity: 0.5
  },
  'Lava World': {
    symbols: ['🔥', '✨', '🌋'],
    opacity: 0.35
  }
}

function WorldEffects({ world = 'Green Meadows' }) {
  const theme = WORLD_EFFECTS[world] || WORLD_EFFECTS['Green Meadows']

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 14 }).map((_, index) => {
        const symbol = theme.symbols[index % theme.symbols.length]

        return (
          <motion.div
            key={`${world}-${index}`}
            initial={{
              x: `${(index * 37) % 100}vw`,
              y: '110vh',
              opacity: 0
            }}
            animate={{
              y: '-10vh',
              x: [
                `${(index * 37) % 100}vw`,
                `${((index * 37) % 100) + 5}vw`,
                `${(index * 37) % 100}vw`
              ],
              rotate: [0, 180, 360],
              opacity: [0, theme.opacity, theme.opacity, 0]
            }}
            transition={{
              duration: 12 + (index % 5) * 3,
              repeat: Infinity,
              delay: index * 0.8,
              ease: 'linear'
            }}
            className="absolute text-xl select-none"
            style={{
              left: 0,
              fontSize: `${16 + (index % 3) * 8}px`
            }}
          >
            {symbol}
          </motion.div>
        )
      })}
    </div>
  )
}

export default WorldEffects