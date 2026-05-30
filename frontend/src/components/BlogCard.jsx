import { Link } from 'react-router-dom'

function BlogCard({ blog }) {
  const authorName = blog.User?.name || 'Anonymous'
  const initial = authorName.charAt(0).toUpperCase()

  // Generate dynamic category tags based on title/content content
  const getTags = () => {
    const text = (blog.title + ' ' + blog.content).toLowerCase()
    const tags = []
    if (text.includes('aws') || text.includes('cloud') || text.includes('s3') || text.includes('ec2') || text.includes('rds')) tags.push('AWS')
    if (text.includes('docker') || text.includes('container') || text.includes('kubernetes') || text.includes('k8s')) tags.push('Docker & K8s')
    if (text.includes('devops') || text.includes('ci/cd') || text.includes('pipeline') || text.includes('terraform')) tags.push('DevOps')
    if (text.includes('react') || text.includes('frontend') || text.includes('css') || text.includes('tailwind')) tags.push('Frontend')
    if (text.includes('node') || text.includes('express') || text.includes('backend') || text.includes('api')) tags.push('Node.js')
    
    // Default tag if none matched
    if (tags.length === 0) {
      // Pick one pseudo-randomly based on ID
      const defaults = ['Cloud Native', 'Engineering', 'Architecture', 'SysOps']
      tags.push(defaults[blog.id % defaults.length])
    }
    return tags.slice(0, 2)
  }

  // Calculate reading time
  const getReadingTime = () => {
    const words = blog.content ? blog.content.split(/\s+/).length : 0
    const wpm = 200 // Average reading speed
    const mins = Math.ceil(words / wpm)
    return `${mins} min read`
  }

  const tags = getTags()
  const readTime = getReadingTime()
  
  // Format Date if exists
  const formatDate = () => {
    if (!blog.createdAt) return 'Recent Post'
    const date = new Date(blog.createdAt)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <Link
      to={`/blog/${blog.id}`}
      className="group bg-gray-900/30 backdrop-blur-md border border-gray-900 hover:border-blue-500/30 rounded-3xl p-8 shadow-xl hover:shadow-[0_10px_30px_rgba(59,130,246,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full no-underline"
    >
      <div>
        {/* Card Header (Author Info) */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            {initial}
          </div>
          <div>
            <h3 className="text-gray-200 font-bold text-sm tracking-wide group-hover:text-blue-400 transition-colors">
              {authorName}
            </h3>
            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mt-0.5">
              {formatDate()}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-blue-950/40 border border-blue-900/30 text-blue-400 shadow-sm"
            >
              {tag}
            </span>
          ))}
          <span className="text-[10px] font-semibold text-gray-500 ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
            {readTime}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-4 leading-snug group-hover:text-gray-100 transition-colors">
          {blog.title}
        </h2>

        {/* Excerpt */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4">
          {blog.content}
        </p>
      </div>

      {/* Footer link */}
      <div>
        <span className="text-blue-500 hover:text-blue-400 font-bold text-sm flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300">
          Read Entire Article 
          <span className="text-base group-hover:translate-x-0.5 transition-transform">→</span>
        </span>
      </div>
    </Link>
  )
}

export default BlogCard