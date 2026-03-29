import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/firebaseConfig'
import { useNavigate, useLocation } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async (e) => {
      e.preventDefault()
      setLoading(true)
      setError("")
      try {
        await signInWithEmailAndPassword(auth, email, password)
        navigate("/admin")
      } catch (err) {
        setError("Invalid credentials. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-pink-300 animate-gradient-move">
        <form
          onSubmit={handleLogin}
          className="bg-white/80 rounded-3xl shadow-2xl p-10 w-full max-w-lg animate-fade-in backdrop-blur-md border border-pink-100"
        >
          <h2 className="text-4xl font-extrabold text-purple-800 mb-10 text-center drop-shadow animate-fade-in">Admin Login</h2>
          {error && <div className="text-red-500 mb-5 text-center animate-fade-in">{error}</div>}
          <div className="mb-7">
            <label className="block text-purple-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              className="w-full px-5 py-4 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-300 transition text-lg bg-white/90"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-10">
            <label className="block text-purple-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              className="w-full px-5 py-4 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-300 transition text-lg bg-white/90"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 text-white font-bold text-xl shadow-xl hover:scale-105 transition-transform duration-200 animate-bounce-slow"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                Logging in...
              </span>
            ) : "Login"}
          </button>
        </form>
      </div>
    )
  }

          {error && (
            <div className="text-pink-600 text-sm text-center bg-pink-50 p-3 rounded-2xl border border-pink-200 animate-pulse">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-2xl hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Logging in...
              </span>
            ) : (
              '✨ Login to Dashboard'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
