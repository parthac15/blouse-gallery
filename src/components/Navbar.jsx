import { Link } from 'react-router-dom'

const Navbar = ({ user, logout }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-pink-50 to-purple-50 border-t border-pink-200 flex justify-around py-3 z-10 shadow-lg backdrop-blur-sm">
      <Link to="/" className="flex flex-col items-center text-purple-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110">
        <span className="text-2xl">🏠</span>
        <span className="text-xs mt-1 font-medium">Home</span>
      </Link>
      <Link to="/favorites" className="flex flex-col items-center text-purple-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110">
        <span className="text-2xl">❤️</span>
        <span className="text-xs mt-1 font-medium">Favorites</span>
      </Link>
      {user ? (
        <div className="flex flex-col items-center">
          <button
            onClick={logout}
            className="flex flex-col items-center text-purple-600 hover:text-red-500 transition-all duration-300 transform hover:scale-110"
          >
            <span className="text-2xl">🚪</span>
            <span className="text-xs mt-1 font-medium">Logout</span>
          </button>
        </div>
      ) : (
        <Link to="/admin" className="flex flex-col items-center text-purple-600 hover:text-pink-600 transition-all duration-300 transform hover:scale-110">
          <span className="text-2xl">⚙️</span>
          <span className="text-xs mt-1 font-medium">Admin</span>
        </Link>
      )}
    </nav>
  )
}

export default Navbar