import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-blue-600">
        MyBlog
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600">
          About
        </Link>
        <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-blue-600">
          Contact
        </Link>
        <Link to="/blog" className="text-sm font-medium text-gray-700 hover:text-blue-600">
          Blog
        </Link>
        
        <div className="h-4 w-px bg-gray-300 mx-1"></div> {/* Divider */}

        {user ? (
          <>
            <span className="text-sm text-gray-600 hidden sm:inline">Hi, {user.name}</span>
            <Link to="/dashboard" className="text-sm text-gray-700 hover:text-blue-600">
              Dashboard
            </Link>
            <Link to="/kanban" className="text-sm text-gray-700 hover:text-blue-600">
              Kanban
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm bg-red-500 text-white px-4 py-1.5 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm text-gray-700 hover:text-blue-600">
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar