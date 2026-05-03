import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 max-w-2xl w-full text-center shadow-2xl">
        <h1 className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Welcome to the App
        </h1>
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          You have successfully logged in. This is a protected route. Experience the beauty of modern glassmorphism and Tailwind CSS design.
        </p>
        <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl px-8 py-3 transition-all duration-300 transform hover:scale-105 shadow-lg">
          Explore Dashboard
        </button>
      </div>
    </div>
  )
}

export default Home