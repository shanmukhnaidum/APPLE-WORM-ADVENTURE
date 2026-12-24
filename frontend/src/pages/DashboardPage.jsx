import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  Coins,
  Trophy,
  Star,
  Play,
  LogOut,
  User,
  Target,
  History
} from 'lucide-react'

function DashboardPage() {

  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [progress, setProgress] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {

    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/login')
      return
    }

    try {

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }

      const [profileResponse, progressResponse] = await Promise.all([

        axios.get(
          'http://127.0.0.1:8000/api/auth/profile/',
          config
        ),

        axios.get(
          'http://127.0.0.1:8000/api/progress/',
          config
        )

      ])

      setUser(profileResponse.data)
      setProgress(progressResponse.data)

    } catch (error) {

      console.error('Dashboard loading failed:', error)

      if (error.response?.status === 401) {

        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')

        navigate('/login')
      }

    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {

    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')

    navigate('/login')
  }

  // Calculate Player Statistics

  const completedLevels = progress.filter(
    (item) => item.is_completed
  ).length

  const totalStars = progress.reduce(
    (total, item) => total + (item.stars || 0),
    0
  )

  if (loading) {

    return (
      <div className="min-h-screen bg-[#080d18] flex items-center justify-center text-lime-400">
        Loading Dashboard...
      </div>
    )

  }

  if (!user) return null

  return (

    <div className="min-h-screen bg-[#080d18] text-white">

      {/* Navbar */}

      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">

        <div className="flex items-center gap-3">

          <Gamepad2 className="text-lime-400" size={30} />

          <h1 className="text-xl font-bold">
            APPLE WORM ADVENTURE
          </h1>

        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </nav>

      {/* Welcome Section */}

      <main className="max-w-7xl mx-auto px-6 py-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >

          <p className="text-lime-400 font-medium mb-2">
            PLAYER DASHBOARD
          </p>

          <h2 className="text-4xl font-bold">
            Welcome back, {user.username}! 👋
          </h2>

          <p className="text-slate-400 mt-3">
            Ready to continue your adventure?
          </p>

        </motion.div>

        {/* Player Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">

          <StatCard
            title="Total Coins"
            value={user.total_coins}
            icon={<Coins size={25} />}
          />

          <StatCard
            title="Player ID"
            value={user.id}
            icon={<User size={25} />}
          />

          <StatCard
            title="Completed Levels"
            value={completedLevels}
            icon={<Trophy size={25} />}
          />

          <StatCard
            title="Total Stars"
            value={totalStars}
            icon={<Star size={25} />}
          />

        </div>

        {/* Game Section */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 bg-gradient-to-br from-lime-400/20 to-emerald-500/5 border border-lime-400/20 rounded-3xl p-8">

            <div className="flex items-center gap-2 text-lime-400 mb-4">

              <Target size={22} />

              <span className="font-semibold">
                YOUR ADVENTURE
              </span>

            </div>

            <h2 className="text-3xl font-bold mb-3">
              Ready to Play?
            </h2>

            <p className="text-slate-300 mb-7">
              Explore challenging puzzles, collect apples,
              grow your worm and reach the portal!
            </p>

            {/* Dashboard Navigation Buttons */}

            <div className="flex flex-col items-start gap-4">

              <button
                onClick={() => navigate('/levels')}
                className="bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold px-7 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Play size={20} />
                Start Adventure
              </button>

              <button
                onClick={() => navigate('/game-history')}
                className="bg-[#111a2b] border border-lime-400/30 hover:border-lime-400 text-lime-400 font-bold px-7 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <History size={20} />
                View Game History
              </button>

              <button
                onClick={() => navigate('/leaderboard')}
                className="bg-[#111a2b] border border-yellow-400/30 hover:border-yellow-400 text-yellow-400 font-bold px-7 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Trophy size={20} />
                View Leaderboard
              </button>
              <button
                onClick={() => navigate('/achievements')}
                className="bg-[#111a2b] border border-lime-400/30 hover:border-lime-400 text-lime-400 font-bold px-7 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Trophy size={20} />
                View Achievements
              </button>

            </div>

          </div>

          {/* Player Profile */}

          <div className="bg-[#111a2b] border border-slate-800 rounded-3xl p-7">

            <div className="w-16 h-16 bg-lime-400/10 rounded-2xl flex items-center justify-center mb-5">

              <User size={32} className="text-lime-400" />

            </div>

            <h3 className="text-xl font-bold mb-5">
              Player Profile
            </h3>

            <div className="space-y-4 text-sm">

              <div>
                <p className="text-slate-500">Username</p>
                <p className="font-semibold">{user.username}</p>
              </div>

              <div>
                <p className="text-slate-500">Email</p>
                <p className="font-semibold break-all">{user.email}</p>
              </div>

              <div>
                <p className="text-slate-500">Player ID</p>
                <p className="font-semibold">{user.id}</p>
              </div>

            </div>

          </div>

        </div>

      </main>

    </div>

  )
}

function StatCard({ title, value, icon }) {

  return (

    <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-6">

      <div className="text-lime-400 mb-4">
        {icon}
      </div>

      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>

    </div>

  )
}

export default DashboardPage