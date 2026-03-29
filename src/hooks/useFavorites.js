import { useState, useEffect } from 'react'

const useFavorites = () => {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('favorites')
    if (stored) {
      setFavorites(JSON.parse(stored))
    }
  }, [])

  const addToFavorites = (item) => {
    const newFavorites = [...favorites, item]
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  const removeFromFavorites = (id) => {
    const newFavorites = favorites.filter(fav => fav.id !== id)
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  const isFavorite = (id) => {
    return favorites.some(fav => fav.id === id)
  }

  const getFavorites = () => {
    return favorites
  }

  return { favorites, addToFavorites, removeFromFavorites, isFavorite, getFavorites }
}

export default useFavorites