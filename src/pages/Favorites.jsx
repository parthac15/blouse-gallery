import BlouseCard from '../components/BlouseCard'
import useFavorites from '../hooks/useFavorites'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-purple-800 text-center animate-fade-in">My Favorite Blouses 💖</h1>
        {favorites.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-8xl mb-6">💃</div>
            <p className="text-purple-600 text-xl font-medium mb-2">No favorites yet</p>
            <p className="text-purple-500">Start adding some beautiful blouses to your favorites! ✨</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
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
