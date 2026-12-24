import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  ArrowLeft,
  Trophy,
  Star,
  Target,
  Clock,
  Footprints,
  Loader2,
  CalendarDays,
  History
} from 'lucide-react'

function GameHistoryPage() {

  const navigate = useNavigate()

  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchGameHistory()
  }, [])

  const fetchGameHistory = async () => {

    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/login')
      return
    }

    try {

      const response = await axios.get(
        'http://127.0.0.1:8000/api/games/',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setHistory(response.data)

    } catch (err) {

      console.error('Game history loading failed:', err)

      setError('Unable to load game history. Please try again.')

      if (err.response?.status === 401) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        navigate('/login')
      }

    } finally {
      setLoading(false)
    }
  }

  const formatDate = (date) => {

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (

    <div className="min-h-screen bg-[#080d18] text-white">

      {/* Navbar */}

      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">

        <div className="flex items-center gap-3">

          <Gamepad2 size={30} className="text-lime-400" />

          <h1 className="text-xl font-bold">
            APPLE WORM ADVENTURE
          </h1>

        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition"
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

      </nav>

      {/* Main Content */}

      <main className="max-w-7xl mx-auto px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >

          <p className="text-lime-400 font-semibold mb-2">
            PLAYER ACTIVITY
          </p>

          <h2 className="text-4xl font-bold flex items-center gap-3">
            <History size={35} className="text-lime-400" />
            Game History
          </h2>

          <p className="text-slate-400 mt-3">
            Track your previous adventures and achievements.
          </p>

        </motion.div>

        {/* History Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Total Attempts
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {history.length}
            </h3>

          </div>

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Completed Games
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {history.filter(
                item => item.status === 'COMPLETED'
              ).length}
            </h3>

          </div>

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Total Stars Earned
            </p>

            <div className="flex items-center gap-2 mt-2">

              <h3 className="text-3xl font-bold">
                {history.reduce(
                  (total, item) => total + item.stars,
                  0
                )}
              </h3>

              <Star
                size={25}
                className="text-yellow-400"
                fill="currentColor"
              />

            </div>

          </div>

        </div>

        {/* Loading */}

        {loading && (

          <div className="flex justify-center py-20">

            <Loader2
              className="animate-spin text-lime-400"
              size={35}
            />

          </div>

        )}

        {/* Error */}

        {!loading && error && (

          <div className="text-center py-16">

            <p className="text-red-400">
              {error}
            </p>

            <button
              onClick={fetchGameHistory}
              className="mt-4 text-lime-400 hover:text-lime-300"
            >
              Try Again
            </button>

          </div>

        )}

        {/* Empty State */}

        {!loading && !error && history.length === 0 && (

          <div className="bg-[#111a2b] border border-slate-800 rounded-3xl p-12 text-center">

            <History
              size={55}
              className="mx-auto text-slate-600 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              No Game History Yet
            </h3>

            <p className="text-slate-400 mb-7">
              Complete your first adventure to see your game history here.
            </p>

            <button
              onClick={() => navigate('/levels')}
              className="bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold px-7 py-3 rounded-xl"
            >
              Start Playing
            </button>

          </div>

        )}

        {/* Game History Cards */}

        {!loading && !error && history.length > 0 && (

          <div className="space-y-5">

            {history.map((item, index) => (

              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#111a2b] border border-slate-800 hover:border-lime-400/40 rounded-2xl p-6 transition"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  {/* Level Information */}

                  <div>

                    <div className="flex items-center gap-3 mb-3">

                      <div className="w-12 h-12 bg-lime-400/10 rounded-xl flex items-center justify-center">

                        <Gamepad2
                          size={25}
                          className="text-lime-400"
                        />

                      </div>

                      <div>

                        <h3 className="text-xl font-bold">
                          {item.level_title}
                        </h3>

                        <p className="text-slate-400 text-sm">
                          Level {item.level_number}
                        </p>

                      </div>

                    </div>

                    <div className="flex items-center gap-2 text-slate-400 text-sm">

                      <CalendarDays size={16} />

                      {formatDate(item.played_at)}

                    </div>

                  </div>

                  {/* Game Statistics */}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">

                    <div>

                      <p className="text-slate-500 text-xs mb-2">
                        Score
                      </p>

                      <div className="flex items-center gap-2">

                        <Target
                          size={17}
                          className="text-lime-400"
                        />

                        <span className="font-bold">
                          {item.score}
                        </span>

                      </div>

                    </div>

                    <div>

                      <p className="text-slate-500 text-xs mb-2">
                        Moves
                      </p>

                      <div className="flex items-center gap-2">

                        <Footprints
                          size={17}
                          className="text-blue-400"
                        />

                        <span className="font-bold">
                          {item.moves}
                        </span>

                      </div>

                    </div>

                    <div>

                      <p className="text-slate-500 text-xs mb-2">
                        Stars
                      </p>

                      <div className="flex items-center gap-1">

                        {Array.from({ length: 3 }).map((_, i) => (

                          <Star
                            key={i}
                            size={17}
                            className={
                              i < item.stars
                                ? 'text-yellow-400'
                                : 'text-slate-700'
                            }
                            fill={
                              i < item.stars
                                ? 'currentColor'
                                : 'none'
                            }
                          />

                        ))}

                      </div>

                    </div>

                    <div>

                      <p className="text-slate-500 text-xs mb-2">
                        Status
                      </p>

                      <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-3 py-2 rounded-full">
                        {item.status}
                      </span>

                    </div>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

        {/* Back Button */}

        <div className="mt-10">

          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-lime-400 transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

        </div>

      </main>

    </div>

  )
}

export default GameHistoryPage