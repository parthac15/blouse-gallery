import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'
import useFavorites from '../hooks/useFavorites'
import WhatsAppOrderButton from '../components/WhatsAppOrderButton'

const DesignDetails = () => {
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()
  const [blouse, setBlouse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    // Set up real-time listener for specific blouse document
    const unsubscribe = onSnapshot(
      doc(db, 'blouses', id),
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          setBlouse({ id: docSnapshot.id, ...docSnapshot.data() })
        } else {
          setBlouse(null)
        }
        setLoading(false)
      },
      (error) => {
        console.error('Error fetching blouse:', error)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="text-6xl mb-4">💃</div>
          <p className="text-purple-600 text-lg font-medium">Loading beautiful design details...</p>
        </div>
      </div>
    )
  }

  if (!blouse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="text-6xl mb-4">😔</div>
          <h1 className="text-2xl font-bold text-purple-800 mb-4">Design Not Found</h1>
          <p className="text-purple-600">The requested blouse design could not be found.</p>
        </div>
      </div>
    )
  }

  const toggleFavorite = () => {
    if (isFavorite(blouse.id)) {
      removeFromFavorites(blouse.id)
    } else {
      addToFavorites(blouse)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 pb-20">
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-pink-200 animate-fade-in">
          {/* Large Image */}
          <div className="relative group">
            <img
              src={blouse.image}
              alt={blouse.name}
              loading="lazy"
              className="w-full h-96 md:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <button
              onClick={toggleFavorite}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-pink-50 transition-all duration-300 transform hover:scale-110 border border-pink-200"
            >
              <span className={`text-2xl transition-colors duration-300 ${isFavorite(blouse.id) ? 'text-pink-500' : 'text-purple-400'}`}>
                {isFavorite(blouse.id) ? '❤️' : '🤍'}
              </span>
            </button>
          </div>

          {/* Details */}
          <div className="p-8 bg-gradient-to-b from-white to-pink-50/50">
            <h1 className="text-4xl font-bold text-purple-800 mb-3 hover:text-pink-600 transition-colors duration-300">{blouse.name}</h1>
            <p className="text-sm text-pink-600 font-semibold mb-6 bg-pink-100 inline-block px-4 py-2 rounded-full border border-pink-200">{blouse.category}</p>
            <p className="text-purple-700 mb-8 leading-relaxed text-lg">{blouse.description}</p>
            <div className="flex items-center justify-between mb-8">
              <span className="text-4xl font-bold text-pink-600 bg-pink-100 px-6 py-3 rounded-2xl border border-pink-200">{blouse.price}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={toggleFavorite}
                className={`flex-1 py-4 px-8 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg border ${
                  isFavorite(blouse.id)
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-pink-200'
                    : 'bg-white text-purple-700 hover:bg-pink-50 border-purple-200 hover:border-pink-300'
                }`}
              >
                {isFavorite(blouse.id) ? '💖 Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
              <WhatsAppOrderButton blouse={blouse} className="flex-1 text-center py-4 px-8 rounded-2xl font-semibold text-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DesignDetails
