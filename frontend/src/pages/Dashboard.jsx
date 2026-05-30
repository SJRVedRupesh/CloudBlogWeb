import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const toast = useToast()
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserBlogs()
  }, [])

  const fetchUserBlogs = async () => {
    try {
      setLoading(true)
      const res = await API.get('/blogs/user')
      setBlogs(res.data)
    } catch (error) {
      console.log(error)
      if (error.response?.status === 401) {
        logout()
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return
    try {
      await API.delete(`/blogs/${id}`)
      setBlogs(blogs.filter(blog => blog.id !== id))
      toast.success('Article deleted successfully')
    } catch (error) {
      console.log(error)
      toast.error('Failed to delete blog')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />

      <div className="flex-grow">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-gray-900">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-500 text-sm mt-1.5 font-medium">
                Manage your cloud articles, drafts, and analytics metrics
              </p>
            </div>

            <Link
              to="/create"
              className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.2)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.35)] hover:-translate-y-0.5 text-sm"
            >
              + Create New Blog
            </Link>
          </div>

          {/* Stats Cards */}
          <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
            <div className="bg-gray-900/30 backdrop-blur-md border border-gray-900 rounded-2xl p-6 hover:border-blue-500/20 transition-colors">
              <h2 className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-2">
                Total Blogs Published
              </h2>
              <p className="text-4xl font-extrabold text-blue-500">
                {blogs.length}
              </p>
            </div>

            <div className="bg-gray-900/30 backdrop-blur-md border border-gray-900 rounded-2xl p-6 hover:border-indigo-500/20 transition-colors">
              <h2 className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-2">
                Estimated Read Time
              </h2>
              <p className="text-4xl font-extrabold text-indigo-400">
                {blogs.reduce((acc, curr) => acc + Math.ceil((curr.content?.split(/\s+/).length || 0) / 200), 0)} <span className="text-sm font-semibold text-gray-500">mins</span>
              </p>
            </div>

            <div className="bg-gray-900/30 backdrop-blur-md border border-gray-900 rounded-2xl p-6 hover:border-cyan-500/20 transition-colors sm:col-span-2 lg:col-span-1">
              <h2 className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-2">
                Platform Status
              </h2>
              <p className="text-xl font-bold text-emerald-400 flex items-center gap-2 mt-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Operational
              </p>
            </div>
          </section>

          {/* Blogs Grid */}
          <section className="py-6">
            <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">
              Your Written Articles
            </h2>

            {loading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-gray-900/25 border border-gray-900 rounded-3xl p-8 animate-pulse">
                    <div className="h-3 bg-gray-800 rounded w-24 mb-4"></div>
                    <div className="h-7 bg-gray-800 rounded w-3/4 mb-3"></div>
                    <div className="space-y-2 mb-6">
                      <div className="h-4 bg-gray-800 rounded w-full"></div>
                      <div className="h-4 bg-gray-800 rounded w-full"></div>
                      <div className="h-4 bg-gray-800 rounded w-2/3"></div>
                    </div>
                    <div className="flex gap-3 border-t border-gray-950/60 pt-4">
                      <div className="h-9 bg-gray-800 rounded-xl w-24"></div>
                      <div className="h-9 bg-gray-800 rounded-xl w-28"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-16 bg-gray-900/20 border border-gray-900 rounded-3xl p-8 max-w-xl mx-auto shadow-sm">
                <p className="text-gray-400 text-lg mb-6">No articles have been created under your account yet.</p>
                <Link
                  to="/create"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md text-sm"
                >
                  Write Your First Article
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="group bg-gray-900/25 backdrop-blur-md border border-gray-900 hover:border-blue-500/20 rounded-3xl p-6 md:p-8 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-gray-500">
                        {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
                      </span>
                      <Link to={`/blog/${blog.id}`}>
                        <h2 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors mt-2 mb-3 leading-snug">
                          {blog.title}
                        </h2>
                      </Link>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                        {blog.content}
                      </p>
                    </div>

                    <div className="flex gap-3 border-t border-gray-950/60 pt-4 mt-auto">
                      <Link
                        to={`/blog/${blog.id}`}
                        className="bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white px-4 py-2.5 rounded-xl transition-all duration-300 text-xs font-bold"
                      >
                        View
                      </Link>
                      <Link
                        to={`/edit/${blog.id}`}
                        className="bg-blue-950/20 hover:bg-blue-600 border border-blue-500/10 hover:border-blue-500 text-blue-400 hover:text-white px-4 py-2.5 rounded-xl transition-all duration-300 text-xs font-bold shadow-md shadow-blue-950/10"
                      >
                        Edit Article
                      </Link>
                      <button
                        onClick={() => handleDelete(blog.id)}
                        className="bg-red-950/20 hover:bg-red-600 border border-red-500/10 hover:border-red-500 text-red-400 hover:text-white px-4 py-2.5 rounded-xl transition-all duration-300 text-xs font-bold shadow-md shadow-red-950/10"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Dashboard