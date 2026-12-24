import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  Trophy,
  Star,
  Brain,
  Coins,
  Lock,
  ArrowLeft,
  Award,
  CheckCircle
} from 'lucide-react'

function AchievementsPage() {

  const navigate = useNavigate()

  const [achievements, setAchievements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAchievements()
  }, [])

  const fetchAchievements = async () => {

  const token = localStorage.getItem('accessToken')

  console.log('React token exists:', !!token)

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

    // Fetch logged-in user profile
    const profileResponse = await axios.get(
      'http://127.0.0.1:8000/api/auth/profile/',
      config
    )

    console.log('React logged-in profile:', profileResponse.data)

    // Fetch achievements
    const response = await axios.get(
      'http://127.0.0.1:8000/api/achievements/',
      config
    )

    console.log(
      'Achievements API Response:',
      JSON.stringify(response.data, null, 2)
    )

    setAchievements(response.data)

  } catch (error) {

    console.error('Achievements loading failed:', error)

    if (error.response?.status === 401) {

      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')

      navigate('/login')
    }

  } finally {

    setLoading(false)

  }
}
  const unlockedCount = achievements.filter(
    achievement => achievement.is_unlocked
  ).length

  const totalCoins = achievements
    .filter(achievement => achievement.is_unlocked)
    .reduce((total, achievement) => total + achievement.reward_coins, 0)

  const getIcon = (icon) => {

    const icons = {
      trophy: Trophy,
      brain: Brain,
      star: Star,
      coins: Coins,
      award: Award
    }

    return icons[icon?.toLowerCase()] || Award
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080d18] flex items-center justify-center text-lime-400">
        Loading Achievements...
      </div>
    )
  }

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
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-400 hover:text-lime-400 transition"
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >

          <p className="text-lime-400 font-medium mb-2">
            PLAYER REWARDS
          </p>

          <h2 className="text-4xl font-bold">
            Achievements 🏆
          </h2>

          <p className="text-slate-400 mt-3">
            Complete challenges, unlock achievements and earn coins!
          </p>

        </motion.div>

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">

          <StatCard
            title="Total Achievements"
            value={achievements.length}
            icon={<Trophy size={25} />}
          />

          <StatCard
            title="Unlocked Achievements"
            value={`${unlockedCount}/${achievements.length}`}
            icon={<CheckCircle size={25} />}
          />

          <StatCard
            title="Coins Earned"
            value={totalCoins}
            icon={<Coins size={25} />}
          />

        </div>

        {/* Achievement Cards */}

        <div className="flex items-center justify-between mb-6">

          <h3 className="text-2xl font-bold">
            All Achievements
          </h3>

          <span className="text-sm text-slate-400">
            {unlockedCount} Unlocked
          </span>

        </div>

        {achievements.length === 0 ? (

          <div className="bg-[#111a2b] border border-slate-800 rounded-2xl p-10 text-center">
            <Trophy size={45} className="text-slate-500 mx-auto mb-4" />
            <p className="text-slate-400">
              No achievements available yet.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {achievements.map((achievement, index) => {

              const Icon = getIcon(achievement.icon)
              const unlocked = achievement.is_unlocked

              return (

                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative rounded-3xl p-7 border transition ${
                    unlocked
                      ? 'bg-gradient-to-br from-lime-400/15 to-emerald-500/5 border-lime-400/40'
                      : 'bg-[#111a2b] border-slate-800'
                  }`}
                >

                  {/* Status */}

                  <div className="flex justify-between items-center mb-6">

                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      unlocked
                        ? 'bg-lime-400/15 text-lime-400'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      <Icon size={32} />
                    </div>

                    {unlocked ? (

                      <span className="flex items-center gap-1 text-xs font-bold text-lime-400 bg-lime-400/10 px-3 py-2 rounded-full">
                        <CheckCircle size={14} />
                        UNLOCKED
                      </span>

                    ) : (

                      <span className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-slate-800 px-3 py-2 rounded-full">
                        <Lock size={14} />
                        LOCKED
                      </span>

                    )}

                  </div>

                  {/* Details */}

                  <h3 className="text-xl font-bold mb-2">
                    {achievement.name}
                  </h3>

                  <p className="text-slate-400 text-sm leading-6 mb-6">
                    {achievement.description}
                  </p>

                  {/* Reward */}

                  <div className="flex items-center justify-between border-t border-slate-700/60 pt-5">

                    <div className="flex items-center gap-2">

                      <Coins size={20} className="text-yellow-400" />

                      <span className="font-bold text-yellow-400">
                        {achievement.reward_coins} Coins
                      </span>

                    </div>

                    {unlocked && achievement.unlocked_at && (

                      <span className="text-xs text-slate-400">
                        {new Date(achievement.unlocked_at).toLocaleDateString()}
                      </span>

                    )}

                  </div>

                </motion.div>

              )

            })}

          </div>

        )}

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

export default AchievementsPage