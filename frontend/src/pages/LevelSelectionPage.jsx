import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  Lock,
  Play,
  Star,
  ArrowLeft,
  Loader2,
  Trophy,
  CheckCircle,
  Mountain,
  Trees,
  Sun,
  Snowflake,
  Flame,
  Crown
} from 'lucide-react'
import api from '../services/api'

const WORLDS = [
  {
    name: 'Green Meadows',
    range: [1, 10],
    subtitle: 'Begin your adventure',
    icon: Trees,
    theme: 'from-green-500/20 to-emerald-950/40',
    color: 'text-green-400',
    border: 'border-green-500/30'
  },
  {
    name: 'Apple Forest',
    range: [11, 20],
    subtitle: 'Explore the enchanted forest',
    icon: Trees,
    theme: 'from-lime-500/20 to-green-950/40',
    color: 'text-lime-400',
    border: 'border-lime-500/30'
  },
  {
    name: 'Desert Adventure',
    range: [21, 30],
    subtitle: 'Survive the burning sands',
    icon: Sun,
    theme: 'from-orange-500/20 to-amber-950/40',
    color: 'text-orange-400',
    border: 'border-orange-500/30'
  },
  {
    name: 'Frozen Kingdom',
    range: [31, 40],
    subtitle: 'Conquer the frozen wilderness',
    icon: Snowflake,
    theme: 'from-cyan-500/20 to-blue-950/40',
    color: 'text-cyan-400',
    border: 'border-cyan-500/30'
  },
  {
    name: 'Lava World',
    range: [41, 50],
    subtitle: 'Face the ultimate challenge',
    icon: Flame,
    theme: 'from-red-500/20 to-orange-950/40',
    color: 'text-red-400',
    border: 'border-red-500/30'
  }
]

function LevelSelectionPage() {
  const navigate = useNavigate()

  const [levels, setLevels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [previewWorlds, setPreviewWorlds] = useState(
    () => sessionStorage.getItem('previewWorlds') === 'true'
  )

  useEffect(() => {
    fetchLevels()
  }, [])

  const fetchLevels = async () => {
    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/login')
      return
    }

    try {
      const response = await api.get('/api/levels/', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setLevels(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      )
    } catch (err) {
      setError('Unable to load levels. Please try again.')

      if (err.response?.status === 401) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const completedLevels = levels.filter(
    level => level.is_completed
  ).length

  const totalStars = levels.reduce(
    (total, level) => total + (level.stars || 0),
    0
  )

  const getDifficultyColor = difficulty => {
    const colors = {
      EASY: 'text-green-400 bg-green-400/10',
      MEDIUM: 'text-yellow-400 bg-yellow-400/10',
      HARD: 'text-orange-400 bg-orange-400/10',
      EXPERT: 'text-red-400 bg-red-400/10'
    }

    return colors[difficulty] || 'text-slate-400 bg-slate-400/10'
  }

  return (
    <div className="min-h-screen bg-[#080d18] text-white">

      <nav className="sticky top-0 z-30 flex items-center justify-between px-5 md:px-10 py-5 bg-[#080d18]/90 backdrop-blur-xl border-b border-white/5">

        <div className="flex items-center gap-3">
          <Gamepad2 size={30} className="text-lime-400" />

          <div>
            <h1 className="text-lg md:text-xl font-black tracking-wide">
              APPLE WORM
            </h1>
            <p className="text-[10px] tracking-[3px] text-lime-400">
              ADVENTURE
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

      </nav>

      <main className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-14">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="text-lime-400 text-xs font-bold tracking-[4px] mb-3">
            YOUR ADVENTURE BEGINS
          </p>

          <h2 className="text-4xl md:text-5xl font-black">
            Choose Your <span className="text-lime-400">World</span>
          </h2>

          <button
            onClick={() => {
            setPreviewWorlds(previous => {
              const next = !previous
              sessionStorage.setItem('previewWorlds', String(next))
              return next
            })
          }}
  className="mt-5 px-5 py-3 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-300 font-bold hover:bg-purple-500/30 transition"
>
  {previewWorlds ? 'Disable World Preview' : 'Enable World Preview'}
</button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">

          <StatCard
            label="TOTAL LEVELS"
            value={50}
            icon={<Gamepad2 />}
          />

          <StatCard
            label="COMPLETED"
            value={completedLevels}
            icon={<Trophy />}
          />

          <StatCard
            label="STARS EARNED"
            value={totalStars}
            icon={<Star />}
          />

        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-lime-400" size={40} />
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16 text-red-400">
            {error}

            <button
              onClick={fetchLevels}
              className="block mx-auto mt-4 text-lime-400"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && levels.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            No levels available.
          </div>
        )}

        {!loading && !error && WORLDS.map((world, worldIndex) => {

          const worldLevels = levels.filter(
            level =>
              level.level_number >= world.range[0] &&
              level.level_number <= world.range[1]
          )

          const completed = worldLevels.filter(
            level => level.is_completed
          ).length

          const Icon = world.icon

          return (
            <motion.section
              key={world.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: worldIndex * 0.12 }}
              className="mb-14"
            >

              <div className={`relative overflow-hidden rounded-3xl border ${world.border} bg-gradient-to-r ${world.theme} p-6 md:p-8 mb-6`}>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                  <div className="flex items-center gap-5">

                    <div className="w-16 h-16 rounded-2xl bg-black/20 flex items-center justify-center">
                      <Icon size={34} className={world.color} />
                    </div>

                    <div>
                      <p className="text-xs tracking-widest text-slate-400 mb-1">
                        WORLD {worldIndex + 1}
                      </p>

                      <h3 className="text-2xl md:text-3xl font-black">
                        {world.name}
                      </h3>

                      <p className="text-sm text-slate-400 mt-1">
                        {world.subtitle}
                      </p>
                    </div>

                  </div>

                  <div className="sm:text-right">

                    <p className="font-bold text-lg">
                      {completed}/10
                    </p>

                    <p className="text-xs text-slate-400 mb-2">
                      Levels completed
                    </p>

                    <div className="w-36 h-2 bg-black/30 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${world.color.replace('text-', 'bg-')}`}
                        style={{
                          width: `${completed * 10}%`
                        }}
                      />
                    </div>

                  </div>

                </div>

              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

                {worldLevels.map((level, index) => {

                  const isLocked = !level.is_unlocked && !previewWorlds
                  const isCompleted = level.is_completed
                  const isMilestone = level.level_number % 10 === 0

                  return (
                    <motion.div
                      key={level.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      whileHover={!isLocked ? { y: -5, scale: 1.02 } : {}}
                      className={`relative rounded-2xl border p-4 transition-all ${
                        isLocked
                          ? 'bg-[#101827] border-slate-800 opacity-60'
                          : isCompleted
                            ? 'bg-[#111e2a] border-green-500/40'
                            : 'bg-[#111a2b] border-slate-700 hover:border-lime-400/60'
                      }`}
                    >

                      <div className="flex items-center justify-between mb-4">

                        <span className="text-xs font-bold text-slate-500">
                          LEVEL {level.level_number}
                        </span>

                        {isLocked ? (
                          <Lock size={18} className="text-slate-500" />
                        ) : isCompleted ? (
                          <CheckCircle size={18} className="text-green-400" />
                        ) : isMilestone ? (
                          <Crown size={19} className="text-yellow-400" />
                        ) : (
                          <Play size={17} className="text-lime-400" />
                        )}

                      </div>

                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        isLocked ? 'bg-slate-800' : 'bg-lime-400/10'
                      }`}>
                        {isLocked ? (
                          <Lock size={23} className="text-slate-500" />
                        ) : (
                          <Gamepad2 size={25} className="text-lime-400" />
                        )}
                      </div>

                      <h4 className="font-bold text-sm mb-2">
                        {level.title}
                      </h4>

                      <span className={`inline-block text-[10px] font-bold px-2 py-1 rounded-full ${getDifficultyColor(level.difficulty)}`}>
                        {level.difficulty}
                      </span>

                      <div className="flex gap-1 mt-4 mb-4">

                        {[1, 2, 3].map(star => (
                          <Star
                            key={star}
                            size={15}
                            className={
                              star <= (level.stars || 0)
                                ? 'text-yellow-400'
                                : 'text-slate-700'
                            }
                            fill={
                              star <= (level.stars || 0)
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                        ))}

                      </div>

                      <button
                        disabled={isLocked}
                        onClick={() => navigate(`/game/${level.id}`)}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                          isLocked
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-lime-400 hover:bg-lime-300 text-slate-950'
                        }`}
                      >

                        {isLocked ? (
                          <>
                            <Lock size={14} />
                            Locked
                          </>
                        ) : isCompleted ? (
                          'Play Again'
                        ) : (
                          'Play Level'
                        )}

                      </button>

                    </motion.div>
                  )
                })}

              </div>

            </motion.section>
          )
        })}

      </main>

    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

      <div className="flex items-center justify-between mb-3">
        <p className="text-xs tracking-wider text-slate-400">
          {label}
        </p>

        <span className="text-lime-400">
          {icon}
        </span>
      </div>

      <h3 className="text-3xl font-black">
        {value}
      </h3>

    </div>
  )
}

export default LevelSelectionPage