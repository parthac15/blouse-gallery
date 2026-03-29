import { useState, useEffect } from 'react'
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'

const AdminDashboard = () => {
  const [blouses, setBlouses] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    category: '',
    price: '',
    description: '',
    isTrending: false
  })
    const [editingId, setEditingId] = useState(null)
    const [submitting, setSubmitting] = useState(false)

  const categories = ['Traditional', 'Modern', 'Party Wear', 'Casual', 'Wedding']

  useEffect(() => {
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

    return unsubscribe
  }, [])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      if (editingId) {
        // Update existing
        await updateDoc(doc(db, 'blouses', editingId), formData)
        setEditingId(null)
      } else {
        // Add new
        await addDoc(collection(db, 'blouses'), formData)
      }

      // Reset form
      setFormData({
        name: '',
        image: '',
        category: '',
        price: '',
        description: '',
        isTrending: false
      })
    } catch (error) {
      console.error('Error saving blouse:', error)
      alert('Error saving blouse. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (blouse) => {
    setFormData({
      name: blouse.name,
      image: blouse.image,
      category: blouse.category,
      price: blouse.price,
      description: blouse.description,
      isTrending: blouse.isTrending || false
    })
    setEditingId(blouse.id)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blouse?')) {
      try {
        await deleteDoc(doc(db, 'blouses', id))
      } catch (error) {
        console.error('Error deleting blouse:', error)
        alert('Error deleting blouse. Please try again.')
      }
    }
  }

  const handleCancel = () => {
    setFormData({
      name: '',
      image: '',
      category: '',
      price: '',
      description: '',
      isTrending: false
    })
    setEditingId(null)
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-100 to-pink-300 p-6 pb-24 animate-gradient-move">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <div className="text-6xl mb-4">👑</div>
          <h1 className="text-4xl font-bold text-purple-800 mb-2">Designer Dashboard</h1>
          <p className="text-purple-600 text-lg">Manage your beautiful blouse collection</p>
        </div>

        {/* Add/Edit Form */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border border-pink-200 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-purple-800 flex items-center">
            <span className="mr-3">✨</span>
            {editingId ? 'Edit Blouse Design' : 'Add New Blouse Design'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-purple-700 mb-2">
                  Design Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 transition-all duration-300"
                  placeholder="Elegant Silk Blouse"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 transition-all duration-300"
                  required
                >
                  <option value="">Choose a category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-700 mb-2">
                  Price *
                </label>
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="e.g., $45"
                  className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 transition-all duration-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-700 mb-2">
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/beautiful-blouse.jpg"
                  className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 transition-all duration-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 bg-white/80 transition-all duration-300"
                placeholder="Describe the beautiful design, materials, and special features..."
                required
              />
            </div>

            <div className="flex items-center bg-pink-50 p-4 rounded-2xl border border-pink-200">
              <input
                type="checkbox"
                name="isTrending"
                checked={formData.isTrending}
                onChange={handleInputChange}
                className="h-5 w-5 text-pink-600 focus:ring-pink-500 border-pink-300 rounded"
              />
              <label className="ml-3 text-sm font-medium text-purple-700">
                🌟 Mark as trending design
              </label>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-2xl hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg"
              >
                {submitting ? (
                  <span className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Saving Design...
                  </span>
                ) : (
                  <span>{editingId ? '💫 Update Design' : '✨ Add Design'}</span>
                )}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Blouses List */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-pink-200 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-purple-800 flex items-center">
            <span className="mr-3">💎</span>
            Your Beautiful Collection ({blouses.length})
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-6"></div>
              <p className="text-purple-600 text-lg font-medium">Loading your designs...</p>
            </div>
          ) : blouses.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎨</div>
              <p className="text-purple-600 text-lg font-medium">No designs added yet.</p>
              <p className="text-purple-500">Start creating your beautiful blouse collection! ✨</p>
            </div>
          ) : (
            <div className="space-y-6">
              {blouses.map((blouse, index) => (
                <div key={blouse.id} className="border border-pink-200 rounded-2xl p-6 bg-gradient-to-r from-white to-pink-50/30 hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="relative">
                      <img
                        src={blouse.image}
                        alt={blouse.name}
                        loading="lazy"
                        className="w-24 h-24 object-cover rounded-2xl shadow-md border border-pink-200"
                      />
                      {blouse.isTrending && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">
                          🌟 Trending
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-purple-800 mb-1">{blouse.name}</h3>
                      <p className="text-sm text-pink-600 font-medium mb-2 bg-pink-100 inline-block px-3 py-1 rounded-full">{blouse.category}</p>
                      <p className="text-2xl font-bold text-pink-600 mb-2">{blouse.price}</p>
                      <p className="text-purple-700 leading-relaxed">{blouse.description}</p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(blouse)}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(blouse.id)}
                        className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-2xl hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
