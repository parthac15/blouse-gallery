import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import DesignDetails from './pages/DesignDetails'
import Favorites from './pages/Favorites'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import useAuth from './hooks/useAuth'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const { user, logout } = useAuth()

  return (
    <BrowserRouter>
      <main className="pb-16">
        <Routes>
          <Route path="/" element={<Home count={count} setCount={setCount} />} />
          <Route path="/design-details" element={<DesignDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Navbar user={user} logout={logout} />
    </BrowserRouter>
  )
}

export default App
