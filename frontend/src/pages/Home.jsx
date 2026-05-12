import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-extrabold text-indigo-900 mb-4">Master Your Studies</h1>
      <p className="text-gray-600 mb-8 max-w-lg text-lg">
        Organize your study sessions, track your tasks, and achieve your academic goals with our smart Study Planner.
      </p>
      {user ? (
        <Link
          to="/dashboard"
          className="bg-indigo-600 text-white px-8 py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Go to your Planner
        </Link>
      ) : (
        <div className="flex gap-4">
          <Link
            to="/register"
            className="bg-indigo-600 text-white px-8 py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Start Planning
          </Link>
          <Link
            to="/login"
            className="bg-white border border-indigo-200 text-indigo-700 px-8 py-3 rounded-md font-medium hover:bg-indigo-50 transition-colors shadow-sm"
          >
            Login
          </Link>
        </div>
      )}
    </div>
  )
}

export default Home