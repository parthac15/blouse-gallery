import { Link } from 'react-router-dom'
import useFavorites from '../hooks/useFavorites'
import WhatsAppOrderButton from './WhatsAppOrderButton'

const BlouseCard = ({ blouse }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()

  const toggleFavorite = () => {
    if (isFavorite(blouse.id)) {
      removeFromFavorites(blouse.id)
    } else {
      addToFavorites(blouse)
    }
  }

  return (
    <div className="bg-gradient-to-br from-pink-100 via-purple-50 to-pink-200 rounded-3xl shadow-2xl hover:shadow-pink-300 overflow-hidden transform hover:scale-105 transition-all duration-500 border-2 border-pink-100 animate-fade-in">
      <div className="relative group">
        <img
          src={blouse.image}
          alt={blouse.name}
          loading="lazy"
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-105"
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-pink-100 transition-all duration-300 hover:scale-110 border border-pink-200"
        >
          <span className={`text-2xl ${isFavorite(blouse.id) ? 'text-pink-500' : 'text-purple-400'} transition-colors duration-300`}>
            {isFavorite(blouse.id) ? '❤️' : '🤍'}
          </span>
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-pink-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      <div className="p-6 bg-gradient-to-b from-white/90 to-pink-50/60">
        <h3 className="font-extrabold text-xl mb-2 text-purple-800 hover:text-pink-600 transition-colors duration-300 drop-shadow-sm">{blouse.name}</h3>
        <p className="text-xs text-pink-700 font-bold mb-3 bg-pink-100 inline-block px-3 py-1 rounded-full border border-pink-200 shadow-sm tracking-wide uppercase">{blouse.category}</p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-2xl font-extrabold text-pink-600 drop-shadow">{blouse.price}</p>
          <div className="flex gap-2">
            <Link
              to={`/design-details?id=${blouse.id}`}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-4 py-2 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110 shadow-lg font-semibold tracking-wide"
            >
              Details
            </Link>
            <WhatsAppOrderButton blouse={blouse} className="text-xs px-4 py-2 shadow-lg hover:scale-110 transition-transform duration-300 rounded-xl bg-green-400/90 hover:bg-green-500/90 text-white font-bold" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlouseCard