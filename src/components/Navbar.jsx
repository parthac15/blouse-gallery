import { Link } from 'react-router-dom'

const Navbar = ({ user, logout }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-pink-200 via-purple-100 to-pink-100 border-t-2 border-pink-300 flex justify-around py-4 z-20 shadow-2xl backdrop-blur-xl animate-fade-in">
      <Link to="/" className="flex flex-col items-center text-purple-700 hover:text-pink-600 transition-all duration-300 transform hover:scale-125">
        <span className="text-3xl">🏡</span>
        <span className="text-xs mt-1 font-bold tracking-wide">Home</span>
      </Link>
      <Link to="/favorites" className="flex flex-col items-center text-pink-600 hover:text-purple-700 transition-all duration-300 transform hover:scale-125">
        <span className="text-3xl">💖</span>
        <span className="text-xs mt-1 font-bold tracking-wide">Favorites</span>
      </Link>
      {user ? (
        <div className="flex flex-col items-center">
          <button
            onClick={logout}
            className="flex flex-col items-center text-purple-700 hover:text-red-500 transition-all duration-300 transform hover:scale-125"
          >
            <span className="text-3xl">🚪</span>
            <span className="text-xs mt-1 font-bold tracking-wide">Logout</span>
          </button>
        </div>
      ) : (
        <Link to="/admin" className="flex flex-col items-center text-purple-700 hover:text-pink-600 transition-all duration-300 transform hover:scale-125">
          <span className="text-3xl">👑</span>
          <span className="text-xs mt-1 font-bold tracking-wide">Admin</span>
        </Link>
      )}
    </nav>
  )
}

export default Navbar