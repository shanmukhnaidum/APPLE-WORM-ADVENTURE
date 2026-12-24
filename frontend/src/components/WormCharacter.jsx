import { motion } from 'framer-motion'

function WormCharacter({
  isHead = false,
  direction = 'RIGHT',
  expression = 'happy',
  size = 42
}) {
  const rotations = {
    RIGHT: 0,
    DOWN: 90,
    LEFT: 180,
    UP: -90
  }

  if (!isHead) {
    return (
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{
          scale: [1, 1.06, 1],
          y: [0, -2, 0]
        }}
        transition={{
          duration: 1.4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{ width: size, height: size }}
        className="relative flex items-center justify-center"
      >
        {/* Premium worm body */}
        <div className="absolute inset-[4px] rounded-[48%] 
          bg-gradient-to-br from-lime-200 via-lime-400 to-green-800
          border border-lime-200/70
          shadow-[inset_-5px_-6px_10px_rgba(0,0,0,0.35),inset_3px_3px_8px_rgba(255,255,255,0.45),0_3px_12px_rgba(132,204,22,0.35)]"
          style={{ transform: 'scaleX(1.08)' }}
        />

        {/* Glossy highlight */}
        <div className="absolute top-[17%] left-[23%] 
          w-[38%] h-[17%] rounded-full
          bg-white/55 blur-[2px]"
        />

        {/* Secondary reflection */}
        <div className="absolute top-[38%] left-[18%]
          w-[12%] h-[8%] rounded-full
          bg-white/30 blur-[1px]"
        />

        {/* Bottom shading */}
        <div className="absolute bottom-[15%] right-[18%]
          w-[22%] h-[18%] rounded-full
          bg-green-950/20 blur-[3px]"
        />
      </motion.div>
    )
  }

  const expressions = {
    happy: {
      mouth: 'M 34 53 Q 50 68 66 53',
      eyes: 'normal'
    },
    excited: {
      mouth: 'M 31 49 Q 50 75 69 49',
      eyes: 'wide'
    },
    surprised: {
      mouth: 'M 43 51 Q 50 64 57 51',
      eyes: 'wide'
    },
    dizzy: {
      mouth: 'M 36 57 Q 50 47 64 57',
      eyes: 'dizzy'
    },
    victory: {
      mouth: 'M 30 49 Q 50 77 70 49',
      eyes: 'normal'
    },
    eating: {
      mouth: 'M 38 49 Q 50 85 62 49 Q 50 55 38 49 Z',
      eyes: 'wide'
    },
  }

  const face = expressions[expression] || expressions.happy

  return (
    <motion.div
      style={{
        width: size,
        height: size,
        transformOrigin: 'center'
      }}
      animate={{
        rotate: rotations[direction] ?? 0,
        y: [0, -1.5, 0]
      }}
      transition={{
        rotate: { duration: 0.15 },
        y: {
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut'
        }
      }}
      className="relative flex items-center justify-center"
    >
      <svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        className="overflow-visible drop-shadow-[0_4px_7px_rgba(0,0,0,0.35)]"
      >
        <defs>
          <radialGradient id="premiumWormSkin" cx="30%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#eaffaa" />
            <stop offset="35%" stopColor="#a3e635" />
            <stop offset="75%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#166534" />
          </radialGradient>
        </defs>

        {/* Head */}
        <ellipse
          cx="50"
          cy="51"
          rx="44"
          ry="41"
          fill="url(#premiumWormSkin)"
          stroke="#84cc16"
          strokeWidth="2"
        />

        {/* Top shine */}
        <ellipse
          cx="35"
          cy="22"
          rx="20"
          ry="8"
          fill="#ffffff"
          opacity="0.35"
        />

        <ellipse
          cx="26"
          cy="30"
          rx="5"
          ry="3"
          fill="#ffffff"
          opacity="0.25"
        />

        {/* Cheeks */}
        <ellipse
          cx="22"
          cy="57"
          rx="9"
          ry="5"
          fill="#fb7185"
          opacity="0.5"
        />

        <ellipse
          cx="78"
          cy="57"
          rx="9"
          ry="5"
          fill="#fb7185"
          opacity="0.5"
        />

        {/* Eyes */}
        {face.eyes === 'dizzy' ? (
          <>
            <path
              d="M 27 29 L 43 45 M 43 29 L 27 45"
              stroke="#172554"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <path
              d="M 57 29 L 73 45 M 73 29 L 57 45"
              stroke="#172554"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <motion.g
              animate={{
                scaleY: [1, 1, 0.08, 1, 1]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                times: [0, 0.85, 0.9, 0.95, 1]
              }}
              style={{ transformOrigin: '36px 38px' }}
            >
              <ellipse
                cx="36"
                cy="38"
                rx="11"
                ry={face.eyes === 'wide' ? 14 : 12}
                fill="white"
              />

              <circle cx="38" cy="40" r="5.5" fill="#172554" />
              <circle cx="40" cy="37" r="2.5" fill="white" />
            </motion.g>

            <motion.g
              animate={{
                scaleY: [1, 1, 0.08, 1, 1]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                times: [0, 0.85, 0.9, 0.95, 1]
              }}
              style={{ transformOrigin: '64px 38px' }}
            >
              <ellipse
                cx="64"
                cy="38"
                rx="11"
                ry={face.eyes === 'wide' ? 14 : 12}
                fill="white"
              />

              <circle cx="66" cy="40" r="5.5" fill="#172554" />
              <circle cx="68" cy="37" r="2.5" fill="white" />
            </motion.g>
          </>
        )}

        {/* Smile */}
        <path
        d={face.mouth}
        stroke="#14532d"
        strokeWidth="3.5"
        fill={expression === 'eating' ? '#14532d' : 'none'}
        strokeLinecap="round"
      />

        {/* Victory sparkles */}
        {expression === 'victory' && (
          <g fill="#fde047">
            <path d="M 12 10 L 16 20 L 26 24 L 16 28 L 12 38 L 8 28 L -2 24 L 8 20 Z" />
            <path d="M 88 10 L 92 20 L 102 24 L 92 28 L 88 38 L 84 28 L 74 24 L 84 20 Z" />
          </g>
        )}
      </svg>
    </motion.div>
  )
}

export default WormCharacter