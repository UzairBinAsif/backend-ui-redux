import React from 'react'

const VerifyOtp = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Verify OTP</h2>
          <p className="text-gray-400">Enter the 6-digit code sent to your email.</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-4 text-center">One-Time Password</label>
            <div className="flex justify-center gap-2">
              {[...Array(6)].map((_, i) => (
                <input 
                  key={i}
                  type="text" 
                  maxLength={1}
                  className="w-12 h-14 text-center bg-white/5 border border-white/10 rounded-lg text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg px-4 py-3 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
          >
            Verify Account
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 text-sm">
          Didn't receive the code?{' '}
          <button type="button" className="text-blue-400 hover:text-blue-300 font-medium transition-colors cursor-pointer bg-transparent border-none">
            Resend Code
          </button>
        </p>
      </div>
    </div>
  )
}

export default VerifyOtp