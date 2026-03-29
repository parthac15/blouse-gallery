import { useState, useEffect, useMemo } from 'react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'
import BlouseCard from '../components/BlouseCard'
import BlouseCardSkeleton from '../components/BlouseCardSkeleton'

const Home = ({ count, setCount }) => {
  const [blouses, setBlouses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  // Dummy data for categories (can be moved to Firestore later)
  const categories = [
    { id: 1, name: 'All', icon: '🌟' },
    { id: 2, name: 'Traditional', icon: '🪔' },
    { id: 3, name: 'Modern', icon: '✨' },
    { id: 4, name: 'Party Wear', icon: '🎉' },
    { id: 5, name: 'Casual', icon: '👕' },
    { id: 6, name: 'Wedding', icon: '💒' },
  ]

  useEffect(() => {
    // Set up real-time listener for blouses collection
    const unsubscribe = onSnapshot(
      collection(db, 'blouses'),
      (snapshot) => {
        const blouseData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setBlouses(blouseData)
        setLoading(false)
      },
      (error) => {
        console.error('Error fetching blouses:', error)
        setLoading(false)
      }
    )

    // Cleanup subscription on unmount
    return unsubscribe
  }, [])

  // Filter blouses based on search and category
  const filteredBlouses = useMemo(() => {
    return blouses.filter(blouse => {
      const matchesSearch = searchTerm === '' ||
        blouse.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blouse.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategory === '' || selectedCategory === 'All' ||
        blouse.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [blouses, searchTerm, selectedCategory])

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName === 'All' ? '' : categoryName)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Header with Search */}
      <header className="bg-white/80 backdrop-blur-sm shadow-lg p-4 border-b border-pink-200">
        <div className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search beautiful blouses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/90 shadow-sm transition-all duration-300"
            />
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-pink-400 text-lg">🔍</span>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <section className="p-4">
        <h2 className="text-xl font-bold mb-6 text-purple-800 text-center">Choose Your Style</h2>
        <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              className={`flex-shrink-0 rounded-2xl p-4 shadow-lg text-center min-w-[100px] transition-all duration-300 transform hover:scale-105 hover:shadow-xl border border-pink-100 ${
                (selectedCategory === category.name && category.name !== 'All') || (selectedCategory === '' && category.name === 'All')
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-pink-200'
                  : 'bg-white/90 hover:bg-pink-50 text-purple-700'
              }`}
            >
              <div className="text-3xl mb-2 animate-pulse">{category.icon}</div>
              <p className="text-sm font-semibold">{category.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Blouses */}
      <section className="p-4 pb-20">
        <h2 className="text-xl font-bold mb-6 text-purple-800 text-center animate-fade-in">
          {selectedCategory ? `${selectedCategory} Collection` : 'Featured Collection'}
          {searchTerm && ` - "${searchTerm}"`}
          <span className="text-pink-600 ml-2">({filteredBlouses.length})</span>
        </h2>
        {loading ? (
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, index) => (
              <BlouseCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredBlouses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💃</div>
            <p className="text-purple-600 text-lg font-medium">
              {blouses.length === 0 ? 'No beautiful blouses available yet' : 'No blouses match your search'}
            </p>
            {(searchTerm || selectedCategory) && (
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('')
                }}
                className="mt-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Clear filters ✨
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredBlouses.map((blouse, index) => (
              <div key={blouse.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <BlouseCard blouse={blouse} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Counter for demo */}
      <div className="p-4 text-center pb-24">
        <button
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count} ✨
        </button>
      </div>
    </div>
  )
}

export default Home
