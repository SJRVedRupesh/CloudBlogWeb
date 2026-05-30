import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function EditBlog() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const toast = useToast()

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchBlog()
  }, [id])

  const fetchBlog = async () => {
    try {
      const res = await API.get(`/blogs/${id}`)
      setFormData({
        title: res.data.title,
        content: res.data.content
      })
    } catch (error) {
      console.log(error)
      if (error.response?.status === 401) {
        logout()
        navigate('/login')
      }
      toast.error('Failed to load article')
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      await API.put(`/blogs/${id}`, formData)
      toast.success('Article updated successfully')
      navigate(`/blog/${id}`)
    } catch (error) {
      console.log(error)
      toast.error('Failed to update article. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const wordCount = formData.content ? formData.content.split(/\s+/).filter(Boolean).length : 0
  const readTime = Math.ceil(wordCount / 200)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="max-w-3xl w-full mx-auto px-6 py-16 animate-pulse">
            <div className="h-10 bg-gray-800 rounded-xl w-48 mb-8"></div>
            <div className="h-14 bg-gray-800 rounded-xl w-full mb-6"></div>
            <div className="h-64 bg-gray-800 rounded-xl w-full"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-6 py-12 relative overflow-hidden bg-grid-pattern">
        {/* Glowing Accents */}
        <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[90px] pointer-events-none"></div>

        <form
          onSubmit={handleSubmit}
          className="relative bg-gray-900/35 backdrop-blur-2xl p-8 md:p-12 rounded-3xl w-full max-w-3xl border border-gray-900/60 shadow-[0_20px_50px_rgba(0,0,0,0.3)] z-10"
        >
          <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight">
                Edit Article
              </h1>
              <p className="text-gray-500 text-sm mt-1.5 font-medium">
                Refine and update your published content
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold">
              <span>{wordCount} words</span>
              <span className="w-1 h-1 rounded-full bg-gray-700"></span>
              <span>{readTime} min read</span>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 text-sm font-semibold mb-2.5">
              Blog Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              placeholder="e.g. Setting up AWS VPC with Terraform"
              onChange={handleChange}
              required
              className="w-full p-4.5 rounded-xl bg-gray-950/60 border border-gray-950 focus:border-blue-500/50 outline-none text-white transition-all text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
            />
          </div>

          <div className="mb-8">
            <label className="block text-gray-300 text-sm font-semibold mb-2.5">
              Article Content
            </label>
            <textarea
              rows="14"
              name="content"
              value={formData.content}
              placeholder="Write your cloud engineering blog here..."
              onChange={handleChange}
              required
              className="w-full p-4.5 rounded-xl bg-gray-950/60 border border-gray-950 focus:border-blue-500/50 outline-none text-white transition-all text-sm font-sans leading-relaxed shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] resize-y min-h-[300px]"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto border border-gray-800 hover:border-gray-700 bg-gray-900/20 text-gray-400 hover:text-white px-6 py-3 rounded-xl text-sm font-bold transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.2)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.35)] hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none text-sm"
            >
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  )
}

export default EditBlog
