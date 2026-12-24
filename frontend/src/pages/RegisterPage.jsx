import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Gamepad2,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react'
import api from '../services/api'

function RegisterPage() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {

      const response = await api.post(
        '/api/auth/register/',
        {
          username: formData.username,
          email: formData.email,
          password: formData.password
        }
      )

      setSuccess('Account created successfully! Redirecting to login...')

      setTimeout(() => {
        navigate('/login')
      }, 1800)

    } catch (err) {

      const data = err.response?.data

      if (data) {
        const messages = Object.entries(data)
          .map(([field, errors]) => {
            const message = Array.isArray(errors)
              ? errors.join(' ')
              : String(errors)

            return `${field}: ${message}`
          })

        setError(messages.join(' | '))
      } else {
        setError('Unable to connect to the server. Please try again.')
      }

    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    "w-full bg-[#0B1220] border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white placeholder-gray-500 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-400/10"

  return (

    <div className="min-h-screen bg-[#080D19] text-white flex items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* Background Effects */}

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-[120px]" />

      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

      {/* Back Home */}

      <Link
        to="/"
        className="absolute top-7 left-7 flex items-center gap-3 text-gray-400 hover:text-green-400 transition"
      >
        <Gamepad2 size={25} />
        <span className="font-bold">APPLE WORM</span>
      </Link>

      {/* Registration Card */}

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >

        <div className="bg-[#101827]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/40">

          {/* Heading */}

          <div className="text-center mb-8">

            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20 mb-6">
              <Gamepad2 size={32} className="text-black" />
            </div>

            <div className="inline-flex items-center gap-2 text-green-400 text-xs font-semibold tracking-widest bg-green-400/10 px-4 py-2 rounded-full mb-4">
              <Sparkles size={14} />
              JOIN THE ADVENTURE
            </div>

            <h1 className="text-3xl font-extrabold">
              Create Account
            </h1>

            <p className="text-gray-400 mt-3 text-sm">
              Start your journey and become a puzzle master.
            </p>

          </div>

          {/* Alerts */}

          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}

          {/* Form */}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Username */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Username
              </label>

              <div className="relative">

                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                <input
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />

              </div>

            </div>

            {/* Email */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className={inputClass}
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

            </div>

            {/* Confirm Password */}

            <div>

              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={19} />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-400"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

            </div>

            {/* Submit */}

            <button
              type="submit"
              disabled={loading || Boolean(success)}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-green-400 text-black font-bold text-lg hover:bg-green-300 transition shadow-lg shadow-green-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {loading ? 'Creating Account...' : 'Create Account'}

              {!loading && <ArrowRight size={20} />}

            </button>

          </form>

          {/* Login Link */}

          <p className="text-center text-gray-400 text-sm mt-8">

            Already have an account?

            <Link
              to="/login"
              className="text-green-400 font-semibold ml-2 hover:text-green-300"
            >
              Login
            </Link>

          </p>

          <p className="text-center text-gray-600 text-xs mt-6">
            By creating an account, you agree to play fair and enjoy the adventure.
          </p>

        </div>

      </motion.div>

    </div>
  )
}

export default RegisterPage