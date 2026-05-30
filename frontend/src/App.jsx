import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateBlog from './pages/CreateBlog'
import EditBlog from './pages/EditBlog'

import ProtectedRoute from './routes/ProtectedRoute'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Blogs />} />

        <Route path="/blog/:id" element={<BlogDetail />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditBlog />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  )

}

export default App