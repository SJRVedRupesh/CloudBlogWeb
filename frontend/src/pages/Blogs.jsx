import { useEffect, useState } from 'react'

import API from '../services/api'

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BlogCard from '../components/BlogCard'
import Footer from '../components/Footer'

function Blogs() {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'AWS', 'Docker', 'DevOps', 'Frontend', 'Node.js']

  useEffect(() => {

    fetchBlogs()

  }, [])

  const fetchBlogs = async () => {

    try {

      setLoading(true)
      const res = await API.get('/blogs')
      setBlogs(res.data)

    } catch (error) {

      console.log(error)

    } finally {
      setLoading(false)
    }

  }

  const filteredBlogs = blogs.filter(blog => {
    const text = (blog.title + ' ' + blog.content + ' ' + (blog.User?.name || '')).toLowerCase()
    const matchesSearch = searchQuery === '' || text.includes(searchQuery.toLowerCase())

    let matchesFilter = true
    if (activeFilter !== 'All') {
      const filterMap = {
        'AWS': ['aws', 'cloud', 's3', 'ec2', 'rds', 'lambda'],
        'Docker': ['docker', 'container', 'kubernetes', 'k8s'],
        'DevOps': ['devops', 'ci/cd', 'pipeline', 'terraform', 'jenkins'],
        'Frontend': ['react', 'frontend', 'css', 'tailwind', 'javascript'],
        'Node.js': ['node', 'express', 'backend', 'api', 'server'],
      }
      const keywords = filterMap[activeFilter] || []
      matchesFilter = keywords.some(kw => text.includes(kw))
    }

    return matchesSearch && matchesFilter
  })

  return (

    <div className="min-h-screen bg-gray-950 flex flex-col">

      <Navbar />

      <Hero />

      <section id="latest-blogs-section" className="px-6 md:px-16 py-20 max-w-7xl mx-auto flex-grow w-full">

        <div className="mb-14">

          <h1 className="text-5xl font-extrabold text-white mb-3">
            Latest Blogs
          </h1>

          <p className="text-gray-400 text-lg mb-8">
            Discover cloud engineering and DevOps content.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="relative flex-1 max-w-lg w-full">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search articles by title, content, or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-900/40 border border-gray-800 focus:border-blue-500/40 outline-none text-white text-sm transition-all placeholder:text-gray-600 backdrop-blur-sm"
              />
            </div>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    activeFilter === filter
                      ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.2)]'
                      : 'bg-gray-900/40 text-gray-400 border border-gray-800 hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-gray-900/30 border border-gray-900 rounded-3xl p-8 animate-pulse">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-gray-800"></div>
                  <div>
                    <div className="h-4 bg-gray-800 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-gray-800 rounded w-16"></div>
                  </div>
                </div>
                <div className="flex gap-2 mb-4">
                  <div className="h-5 bg-gray-800 rounded w-14"></div>
                  <div className="h-5 bg-gray-800 rounded w-20"></div>
                </div>
                <div className="h-7 bg-gray-800 rounded w-3/4 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-800 rounded w-full"></div>
                  <div className="h-4 bg-gray-800 rounded w-full"></div>
                  <div className="h-4 bg-gray-800 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No articles found</h3>
            <p className="text-gray-500 text-sm">
              {searchQuery || activeFilter !== 'All'
                ? 'Try adjusting your search or filter criteria.'
                : 'No blogs have been published yet. Be the first to write one!'}
            </p>
            {(searchQuery || activeFilter !== 'All') && (
              <button
                onClick={() => { setSearchQuery(''); setActiveFilter('All') }}
                className="mt-6 text-blue-500 hover:text-blue-400 text-sm font-bold transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            {(searchQuery || activeFilter !== 'All') && (
              <p className="text-gray-500 text-sm mb-6">
                Showing <span className="text-white font-bold">{filteredBlogs.length}</span> result{filteredBlogs.length !== 1 ? 's' : ''}
              </p>
            )}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                />
              ))}
            </div>
          </>
        )}

      </section>

      <Footer />

    </div>

  )

}

export default Blogs