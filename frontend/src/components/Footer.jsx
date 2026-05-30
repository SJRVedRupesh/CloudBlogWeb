import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-black text-xl text-white mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                C
              </div>
              Cloud<span className="text-blue-500">Blog</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              A production-grade blogging platform for cloud architects and software engineers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-300 font-bold text-sm uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-gray-500 hover:text-blue-400 text-sm transition-colors">Browse Blogs</Link></li>
              <li><Link to="/create" className="text-gray-500 hover:text-blue-400 text-sm transition-colors">Write Article</Link></li>
              <li><Link to="/dashboard" className="text-gray-500 hover:text-blue-400 text-sm transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-gray-300 font-bold text-sm uppercase tracking-wider mb-4">Built With</h4>
            <ul className="space-y-2.5">
              <li className="text-gray-500 text-sm">React + Vite</li>
              <li className="text-gray-500 text-sm">Node.js + Express</li>
              <li className="text-gray-500 text-sm">AWS RDS (PostgreSQL)</li>
              <li className="text-gray-500 text-sm">Docker Containers</li>
            </ul>
          </div>

          {/* Cloud */}
          <div>
            <h4 className="text-gray-300 font-bold text-sm uppercase tracking-wider mb-4">Infrastructure</h4>
            <ul className="space-y-2.5">
              <li className="text-gray-500 text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                All Systems Operational
              </li>
              <li className="text-gray-500 text-sm">AWS EC2 Hosted</li>
              <li className="text-gray-500 text-sm">S3 Static Assets</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} CloudBlog. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="text-gray-700 text-xs">Crafted with</span>
            <span className="text-red-500 text-sm">&#9829;</span>
            <span className="text-gray-700 text-xs">for the cloud community</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
