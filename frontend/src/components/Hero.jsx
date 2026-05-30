import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Hero() {
  const navigate = useNavigate()
  const { token } = useAuth()

  const handleStartWriting = () => {
    if (token) {
      navigate('/create')
    } else {
      navigate('/register')
    }
  }

  const handleExplore = () => {
    // Scroll smoothly to latest blogs
    const target = document.getElementById('latest-blogs-section')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden text-center py-32 px-6 bg-grid-pattern">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/40 border border-blue-800/40 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
          Cloud Native Developer Hub
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
          Publish Your Ideas
          <span className="block mt-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Across The Cloud
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-gray-400 text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed">
          A production-grade, state-of-the-art blogging platform designed for cloud architects and software engineers. Built with React, AWS RDS, Docker, and Node.js.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <button
            onClick={handleStartWriting}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 shadow-[0_4px_25px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_30px_rgba(59,130,246,0.45)] hover:-translate-y-0.5"
          >
            Start Writing
          </button>

          <button
            onClick={handleExplore}
            className="w-full sm:w-auto border border-gray-800 hover:border-gray-700 bg-gray-900/40 hover:bg-gray-900/60 text-gray-300 hover:text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 backdrop-blur-sm"
          >
            Explore Articles
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero