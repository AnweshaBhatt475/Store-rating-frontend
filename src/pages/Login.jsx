import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { loginSchema } from '../utils/validators'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(loginSchema)
  })

  const onSubmit = async (data) => {
    try {
      await login(data)
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div 
  className="min-h-screen w-screen overflow-x-hidden flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1950&q=80')`
  }}
>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f24]/80 via-[#1a1446]/80 to-[#3b1e72]/80"></div>

      {/* Login form */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20 mx-4">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-1">Email</label>
            <input
              {...register('email')}
              className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300"
              placeholder="Enter your email"
            />
            <p className="text-sm text-red-400 mt-1">{errors.email?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300"
              placeholder="Enter your password"
            />
            <p className="text-sm text-red-400 mt-1">{errors.password?.message}</p>
          </div>

          <button
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg font-semibold shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}
