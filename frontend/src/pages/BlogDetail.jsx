import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchBlog()
  }, [id])

  const fetchBlog = async () => {
    try {
      setLoading(true)
      const res = await API.get(`/blogs/${id}`)
      setBlog(res.data)
    } catch (err) {
      console.log(err)
      setError('Article not found or could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  const getReadingTime = (content) => {
    const words = content ? content.split(/\s+/).length : 0
    return Math.ceil(words / 200)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recent'
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric'
    })
  }

  const getTags = () => {
    if (!blog) return []
    const text = (blog.title + ' ' + blog.content).toLowerCase()
    const tags = []
    if (text.includes('aws') || text.includes('cloud') || text.includes('s3') || text.includes('ec2') || text.includes('rds')) tags.push('AWS')
    if (text.includes('docker') || text.includes('container') || text.includes('kubernetes') || text.includes('k8s')) tags.push('Docker & K8s')
    if (text.includes('devops') || text.includes('ci/cd') || text.includes('pipeline') || text.includes('terraform')) tags.push('DevOps')
    if (text.includes('react') || text.includes('frontend') || text.includes('css') || text.includes('tailwind')) tags.push('Frontend')
    if (text.includes('node') || text.includes('express') || text.includes('backend') || text.includes('api')) tags.push('Node.js')
    if (tags.length === 0) {
      const defaults = ['Cloud Native', 'Engineering', 'Architecture', 'SysOps']
      tags.push(defaults[blog.id % defaults.length])
    }
    return tags.slice(0, 3)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="max-w-3xl w-full mx-auto px-6 py-16 animate-pulse">
            <div className="h-4 bg-gray-800 rounded-lg w-24 mb-8"></div>
            <div className="h-10 bg-gray-800 rounded-xl w-3/4 mb-4"></div>
            <div className="h-10 bg-gray-800 rounded-xl w-1/2 mb-8"></div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-gray-800 rounded-xl"></div>
              <div>
                <div className="h-4 bg-gray-800 rounded w-32 mb-2"></div>
                <div className="h-3 bg-gray-800 rounded w-48"></div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-800 rounded w-full"></div>
              <div className="h-4 bg-gray-800 rounded w-full"></div>
              <div className="h-4 bg-gray-800 rounded w-5/6"></div>
              <div className="h-4 bg-gray-800 rounded w-full"></div>
              <div className="h-4 bg-gray-800 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-6">📄</div>
            <h1 className="text-3xl font-extrabold text-white mb-3">Article Not Found</h1>
            <p className="text-gray-400 text-sm mb-8">{error || 'The article you are looking for does not exist.'}</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.2)] text-sm"
            >
              ← Back to Blogs
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const authorName = blog.User?.name || 'Anonymous'
  const initial = authorName.charAt(0).toUpperCase()
  const isOwner = user && blog.User && user.id === blog.User.id
  const tags = getTags()

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Navbar />

      <article className="flex-grow">
        {/* Hero Header */}
        <header className="relative overflow-hidden bg-grid-pattern border-b border-gray-900">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto px-6 pt-16 pb-12">
            {/* Back Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-400 text-sm font-semibold mb-8 transition-colors"
            >
              <span>←</span> All Articles
            </Link>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-lg bg-blue-950/40 border border-blue-900/30 text-blue-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6">
              {blog.title}
            </h1>

            {/* Meta Row */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                  {initial}
                </div>
                <div>
                  <p className="text-gray-200 font-bold text-sm">{authorName}</p>
                  <p className="text-gray-500 text-xs font-medium">
                    {formatDate(blog.createdAt)} · {getReadingTime(blog.content)} min read
                  </p>
                </div>
              </div>

              {isOwner && (
                <Link
                  to={`/edit/${blog.id}`}
                  className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-blue-400 bg-gray-900/50 hover:bg-gray-900 border border-gray-800 hover:border-blue-500/30 px-4 py-2 rounded-xl transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="prose-custom text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-wrap">
            {blog.content}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="max-w-3xl mx-auto px-6 pb-16">
          <div className="border-t border-gray-900 pt-8 flex items-center justify-between">
            <Link
              to="/"
              className="text-gray-400 hover:text-white text-sm font-semibold transition-colors flex items-center gap-2"
            >
              ← Back to all articles
            </Link>

            {isOwner && (
              <Link
                to={`/edit/${blog.id}`}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.2)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.35)] hover:-translate-y-0.5 text-sm"
              >
                Edit Article
              </Link>
            )}
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

export default BlogDetail
