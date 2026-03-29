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
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 border border-pink-100">
      <div className="relative group">
        <img
          src={blouse.image}
          alt={blouse.name}
          loading="lazy"
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-pink-50 transition-all duration-200 hover:scale-110"
        >
          <span className={`text-xl ${isFavorite(blouse.id) ? 'text-pink-500' : 'text-gray-400'} transition-colors duration-200`}>
            {isFavorite(blouse.id) ? '❤️' : '🤍'}
          </span>
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4 bg-gradient-to-b from-white to-pink-50/30">
        <h3 className="font-bold text-lg mb-1 text-gray-800 hover:text-pink-600 transition-colors duration-200">{blouse.name}</h3>
        <p className="text-sm text-purple-600 font-medium mb-2 bg-purple-100 inline-block px-2 py-1 rounded-full">{blouse.category}</p>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-pink-600">{blouse.price}</p>
          <div className="flex gap-2">
            <Link
              to={`/design-details?id=${blouse.id}`}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-md"
            >
              Details
            </Link>
            <WhatsAppOrderButton blouse={blouse} className="text-xs px-3 py-2 shadow-md hover:scale-105 transition-transform duration-200" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlouseCard