import BlouseCard from '../components/BlouseCard'
import useFavorites from '../hooks/useFavorites'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-pink-200 p-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-10 text-purple-800 text-center animate-fade-in drop-shadow">My Favorite Blouses 💖</h1>
        {favorites.length === 0 ? (
          <div className="text-center py-24 animate-fade-in">
            <div className="text-9xl mb-8">💃</div>
            <p className="text-pink-600 text-2xl font-bold mb-3">No favorites yet</p>
            <p className="text-purple-500 text-lg font-medium">Start adding some beautiful blouses to your favorites! ✨</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {favorites.map((blouse, index) => (
              <div key={blouse.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <BlouseCard blouse={blouse} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites
