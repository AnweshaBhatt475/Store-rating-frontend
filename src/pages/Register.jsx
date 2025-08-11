import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema } from '../utils/validators'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const { register: registerUser } = useAuth()
  const { register, handleSubmit, formState:{ errors, isSubmitting } } = useForm({
    resolver: yupResolver(registerSchema)
  })

  const onSubmit = async (data) => {
    try {
      await registerUser(data)
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
   <div 
  className="min-h-screen w-screen overflow-x-hidden flex items-center justify-center bg-cover bg-center pt-20"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1552152370-fb05b25ff17d?fm=jpg&q=60&w=3000')`
  }}
>


      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f24]/80 via-[#1a1446]/80 to-[#3b1e72]/80"></div>

      {/* Form */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20 mx-4">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Sign up
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-1">Name</label>
            <input {...register('name')} className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300" placeholder="Enter your name" />
            <p className="text-sm text-red-400 mt-1">{errors.name?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Email</label>
            <input {...register('email')} className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300" placeholder="Enter your email" />
            <p className="text-sm text-red-400 mt-1">{errors.email?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Address</label>
            <textarea {...register('address')} className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300" placeholder="Enter your address" />
            <p className="text-sm text-red-400 mt-1">{errors.address?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">Password</label>
            <input type="password" {...register('password')} className="w-full border border-purple-400 bg-transparent text-white p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-300" placeholder="Enter your password" />
            <p className="text-sm text-red-400 mt-1">{errors.password?.message}</p>
          </div>

          <button disabled={isSubmitting} className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg font-semibold shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50">
            {isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  )
}
