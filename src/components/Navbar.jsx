import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 left-0 w-screen bg-gradient-to-r from-indigo-800 to-purple-800 bg-opacity-90 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Left Side */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-white font-bold text-lg tracking-wide">StoreRatings</Link>
          <Link to="/stores" className="text-gray-200 hover:text-white transition">Stores</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-gray-200 hover:text-white transition">Admin</Link>
          )}
          {user?.role === 'owner' && (
            <Link to="/owner" className="text-gray-200 hover:text-white transition">Owner</Link>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="px-4 py-1 border border-white text-white rounded-md hover:bg-white hover:text-indigo-800 transition">
                Login
              </Link>
              <Link to="/register" className="px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-md hover:opacity-90 transition">
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-200 text-sm">
                Hi, {user.name || user.email} ({user.role})
              </span>
              <button
                onClick={logout}
                className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
