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
      <Link to="/" className="text-xl font-black text-indigo-700 tracking-tight flex items-center gap-2">
        <span>⏱️</span> StudySync
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-gray-600 hidden sm:inline-block">Hi, {user.name}</span>
            <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Planner
            </Link>
            <Link to="/focus" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors mr-2">
              Focus Room
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm bg-gray-100 text-gray-700 px-4 py-1.5 rounded-md hover:bg-gray-200 transition-colors font-medium border border-gray-200"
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