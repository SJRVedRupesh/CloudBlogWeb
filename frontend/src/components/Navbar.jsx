import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const navigate = useNavigate()
  const { token, logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-gray-950/75 backdrop-blur-xl border-b border-gray-900 px-6 md:px-16 py-4 flex items-center justify-between sticky top-0 z-50 transition-all duration-300">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 group font-black text-2xl tracking-tight text-white"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-all">
          C
        </div>
        <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent group-hover:text-blue-400 transition-colors">
          Cloud<span className="text-blue-500 font-extrabold">Blog</span>
        </span>
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-6 md:gap-8 text-gray-400 font-medium text-sm">
        <Link
          to="/"
          className="hover:text-white transition-colors duration-200"
        >
          Blogs
        </Link>

        {token && (
          <Link
            to="/dashboard"
            className="hover:text-white transition-colors duration-200"
          >
            Dashboard
          </Link>
        )}

        {token && (
          <Link
            to="/create"
            className="hover:text-white transition-colors duration-200"
          >
            Create
          </Link>
        )}

        <div className="h-4 w-px bg-gray-800 hidden sm:block"></div>

        {!token ? (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="hover:text-white transition-colors duration-200 hidden sm:block"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="relative group overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.35)]"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            {user && (
              <span className="text-gray-500 text-xs hidden md:inline">
                Signed in as <strong className="text-gray-300 font-semibold">{user.name}</strong>
              </span>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-950/30 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.05)] hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar