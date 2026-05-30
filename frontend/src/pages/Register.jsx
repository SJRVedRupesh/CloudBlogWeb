import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { useToast } from '../components/Toast'
import Navbar from '../components/Navbar'

function Register() {
  const navigate = useNavigate()
  const toast = useToast()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await API.post('/auth/register', formData)
      toast.success('Account created! Please log in.')
      navigate('/login')
    } catch (error) {
      console.log(error)
      const errorMsg = error.response?.data?.message || error.response?.data?.error || 'Registration Failed'
      toast.error(`Registration Failed: ${errorMsg}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-between">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-6 py-12 relative overflow-hidden bg-grid-pattern">
        {/* Dynamic Background Glowing Blobs */}
        <div className="absolute top-1/4 right-1/3 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[90px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>

        <form
          onSubmit={handleSubmit}
          className="relative bg-gray-900/35 backdrop-blur-2xl p-8 md:p-10 rounded-3xl w-full max-w-md border border-gray-900/60 shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-10"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              Create Account
            </h1>
            <p className="text-gray-400 text-sm">
              Join the developer-focused cloud blogging platform
            </p>
          </div>

          <div className="mb-5">
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Rupesh Kumar"
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-gray-950/60 border border-gray-900 focus:border-blue-500/50 outline-none text-white transition-all text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-gray-950/60 border border-gray-900 focus:border-blue-500/50 outline-none text-white transition-all text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
            />
          </div>

          <div className="mb-8">
            <label className="block text-gray-300 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              required
              className="w-full p-4 rounded-xl bg-gray-950/60 border border-gray-900 focus:border-blue-500/50 outline-none text-white transition-all text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 disabled:opacity-55 disabled:pointer-events-none"
          >
            {loading ? 'Creating Account...' : 'Get Started'}
          </button>

          <p className="text-center text-gray-400 text-sm mt-8">
            Already have an account?
            <Link
              to="/login"
              className="text-blue-500 hover:text-blue-400 font-bold ml-1.5 transition-colors"
            >
              Log In
            </Link>
          </p>
        </form>
      </div>

      <div className="py-4 text-center text-gray-600 text-xs border-t border-gray-900">
        &copy; {new Date().getFullYear()} CloudBlog. All rights reserved.
      </div>
    </div>
  )
}

export default Register