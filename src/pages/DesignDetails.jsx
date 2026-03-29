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

  useEffect(() => {
    if (!id) {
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
      },
      (error) => {
        console.error('Error fetching blouse:', error)
      }
    )
    return unsubscribe
  }, [id])

  // Handler for favorite button
  const handleFavorite = () => {
    if (!blouse) return
    if (isFavorite(blouse.id)) {
      removeFromFavorites(blouse.id)
    } else {
      addToFavorites(blouse)
    }
  }

  // Handler for WhatsApp order button
  const handleOrder = () => {
    if (!blouse) return
    const message = `Hi! I'm interested in the blouse: ${blouse.name} (${blouse.category}) for ${blouse.price}. Can you tell me more?`
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-100 to-pink-300 p-6 pb-24 animate-gradient-move">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 items-center bg-white/90 rounded-3xl shadow-2xl p-10 animate-fade-in backdrop-blur-md border border-pink-100">
          <img
            src={blouse.image}
            alt={blouse.name}
            className="w-80 h-80 object-cover rounded-3xl shadow-xl border-4 border-pink-200 animate-fade-in"
          />
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold text-purple-800 mb-3 drop-shadow animate-fade-in">{blouse.name}</h2>
            <p className="text-xl text-pink-600 font-bold mb-3 bg-pink-100 inline-block px-4 py-2 rounded-full animate-fade-in">{blouse.category}</p>
            <p className="text-3xl font-bold text-pink-600 mb-5 animate-fade-in">{blouse.price}</p>
            <p className="text-purple-700 leading-relaxed mb-8 text-lg animate-fade-in">{blouse.description}</p>
            {blouse.isTrending && (
              <div className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm px-4 py-2 rounded-full shadow-lg animate-pulse mb-5">
                🌟 Trending Design
              </div>
            )}
            <div className="flex gap-5 mt-8">
              <button
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform duration-200 animate-bounce-slow"
                onClick={handleOrder}
              >
                Order via WhatsApp
              </button>
              <button
                className={`px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-fuchsia-400 text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform duration-200 ${blouse && isFavorite(blouse.id) ? 'opacity-80' : ''}`}
                onClick={handleFavorite}
              >
                {blouse && isFavorite(blouse.id) ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DesignDetails
