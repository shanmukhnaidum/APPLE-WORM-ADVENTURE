import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles
} from 'lucide-react'

function LoginPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post(
        '/api/auth/login/',
        formData
      )

      localStorage.setItem('accessToken', response.data.access)
      localStorage.setItem('refreshToken', response.data.refresh)

      navigate('/dashboard')

    } catch (err) {
      setError(
        err.response?.data?.detail || 'Invalid username or password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080d18] flex items-center justify-center px-4 py-10">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >

        <div className="text-center mb-8">

          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-lime-400/10 border border-lime-400/20 mb-5">
            <Gamepad2 size={34} className="text-lime-400" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Welcome Back!
          </h1>

          <p className="text-slate-400 mt-2">
            Continue your Apple Worm Adventure
          </p>

        </div>

        <div className="bg-[#111a2b] border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="text-lime-400" size={18} />
            <h2 className="text-xl font-semibold text-white">
              Player Login
            </h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="text-sm text-slate-300 mb-2 block">
                Username
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  required
                  className="w-full bg-[#080d18] border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:border-lime-400"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-slate-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-[#080d18] border border-slate-700 rounded-xl py-3 pl-12 pr-12 text-white outline-none focus:border-lime-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login to Adventure'}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="text-center text-slate-400 text-sm mt-7">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-lime-400 font-semibold hover:text-lime-300"
            >
              Register
            </Link>
          </p>

        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          APPLE WORM ADVENTURE
        </p>

      </motion.div>

    </div>
  )
}

export default LoginPage