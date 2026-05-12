import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-extrabold text-blue-900 mb-4">Welcome to Our Community</h1>
      <p className="text-gray-600 mb-8 max-w-lg text-lg">
        Join the conversation! Read the latest stories from our community members, share your own thoughts, and connect with people just like you.
      </p>
      {user ? (
        <div className="flex gap-4">
          <Link
            to="/blog"
            className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            Read the Blog
          </Link>
          <Link
            to="/dashboard"
            className="bg-white border border-blue-200 text-blue-700 px-8 py-3 rounded-md font-medium hover:bg-blue-50 transition-colors shadow-sm"
          >
            My Dashboard
          </Link>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/blog"
            className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            Read the Blog
          </Link>
          <Link
            to="/register"
            className="bg-white border border-blue-200 text-blue-700 px-8 py-3 rounded-md font-medium hover:bg-blue-50 transition-colors shadow-sm"
          >
            Join the Community
          </Link>
        </div>
      )}
    </div>
  )
}

export default Home