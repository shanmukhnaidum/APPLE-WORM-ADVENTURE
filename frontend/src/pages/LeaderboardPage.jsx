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
  Medal,
  Loader2,
  Crown
} from 'lucide-react'

function LeaderboardPage() {

  const navigate = useNavigate()

  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentUserId, setCurrentUserId] = useState(null)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {

    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/login')
      return
    }

    try {

      const [leaderboardResponse, profileResponse] = await Promise.all([

        axios.get(
          'http://127.0.0.1:8000/api/leaderboard/',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        ),

        axios.get(
          'http://127.0.0.1:8000/api/auth/profile/',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

      ])

      setPlayers(leaderboardResponse.data)
      setCurrentUserId(profileResponse.data.id)

    } catch (err) {

      console.error('Leaderboard loading failed:', err)

      setError('Unable to load leaderboard. Please try again.')

      if (err.response?.status === 401) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        navigate('/login')
      }

    } finally {
      setLoading(false)
    }
  }

  const getRankStyle = (rank) => {

    switch (rank) {

      case 1:
        return {
          color: 'text-yellow-400',
          background: 'bg-yellow-400/10',
          medal: '🥇'
        }

      case 2:
        return {
          color: 'text-slate-300',
          background: 'bg-slate-300/10',
          medal: '🥈'
        }

      case 3:
        return {
          color: 'text-orange-400',
          background: 'bg-orange-400/10',
          medal: '🥉'
        }

      default:
        return {
          color: 'text-slate-400',
          background: 'bg-slate-400/10',
          medal: null
        }
    }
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

      <main className="max-w-6xl mx-auto px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >

          <div className="flex justify-center mb-5">

            <div className="w-20 h-20 rounded-3xl bg-yellow-400/10 flex items-center justify-center">

              <Trophy
                size={42}
                className="text-yellow-400"
              />

            </div>

          </div>

          <p className="text-lime-400 font-semibold mb-2">
            GLOBAL RANKINGS
          </p>

          <h2 className="text-4xl font-bold">
            Leaderboard
          </h2>

          <p className="text-slate-400 mt-3">
            Compete with other players and climb the rankings!
          </p>

        </motion.div>

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Total Players
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {players.length}
            </h3>

          </div>

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Highest Score
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {players.length > 0 ? players[0].total_score : 0}
            </h3>

          </div>

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Your Rank
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {players.find(player => player.id === currentUserId)?.rank || '-'}
            </h3>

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

          <div className="text-center py-16 text-red-400">

            {error}

            <button
              onClick={fetchLeaderboard}
              className="block mx-auto mt-4 text-lime-400"
            >
              Try Again
            </button>

          </div>

        )}

        {/* Empty State */}

        {!loading && !error && players.length === 0 && (

          <div className="bg-[#111a2b] border border-slate-800 rounded-3xl p-12 text-center">

            <Trophy
              size={50}
              className="mx-auto text-slate-600 mb-5"
            />

            <h3 className="text-2xl font-bold mb-3">
              No Rankings Yet
            </h3>

            <p className="text-slate-400">
              Complete your first level to appear on the leaderboard.
            </p>

          </div>

        )}

        {/* Leaderboard Table */}

        {!loading && !error && players.length > 0 && (

          <div className="bg-[#111a2b] border border-slate-800 rounded-3xl overflow-hidden">

            <div className="p-6 border-b border-slate-800">

              <h3 className="text-xl font-bold flex items-center gap-2">

                <Crown className="text-yellow-400" size={23} />

                Top Players

              </h3>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="bg-[#0c1525] text-slate-400 text-sm">

                  <tr>

                    <th className="px-6 py-5">Rank</th>
                    <th className="px-6 py-5">Player</th>
                    <th className="px-6 py-5">Levels</th>
                    <th className="px-6 py-5">Stars</th>
                    <th className="px-6 py-5">Total Score</th>

                  </tr>

                </thead>

                <tbody>

                  {players.map((player, index) => {

                    const rankStyle = getRankStyle(player.rank)

                    const isCurrentUser = player.id === currentUserId

                    return (

                      <motion.tr
                        key={player.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.06 }}
                        className={`border-t border-slate-800 transition ${
                          isCurrentUser
                            ? 'bg-lime-400/10 border-lime-400/30'
                            : 'hover:bg-slate-800/30'
                        }`}
                      >

                        <td className="px-6 py-5">

                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${rankStyle.background} ${rankStyle.color}`}>

                            {rankStyle.medal || player.rank}

                          </div>

                        </td>

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-lime-400/10 flex items-center justify-center text-lime-400 font-bold">

                              {player.username.charAt(0).toUpperCase()}

                            </div>

                            <div>

                              <p className="font-semibold">
                                {player.username}
                              </p>

                              {isCurrentUser && (

                                <span className="text-xs text-lime-400">
                                  You
                                </span>

                              )}

                            </div>

                          </div>

                        </td>

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-2">

                            <Target size={17} className="text-blue-400" />

                            {player.completed_levels}

                          </div>

                        </td>

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-2">

                            <Star
                              size={17}
                              className="text-yellow-400"
                              fill="currentColor"
                            />

                            {player.total_stars}

                          </div>

                        </td>

                        <td className="px-6 py-5 font-bold text-lime-400">

                          {player.total_score}

                        </td>

                      </motion.tr>

                    )

                  })}

                </tbody>

              </table>

            </div>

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

export default LeaderboardPage