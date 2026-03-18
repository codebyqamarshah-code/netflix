import React from 'react'

function Input() {
  return (
    <>

          <div className="bg-black text-white py-10 px-4 md:px-20">
  <p className="text-xl md:text-xl font-semibold text-center mb-4">
    Ready to watch? Enter your email to create or restart your membership.
  </p>

  <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-[700px] mx-auto">
    <input
      type="email"
      placeholder="Email address"
      className="w-full md:w-[400px] h-[50px] px-4 text-white bg-transparent border border-gray-400 rounded placeholder:text-gray-400 placeholder:text-lg"
    />
    <button className="w-full md:w-[200px] h-[50px] bg-red-600 cursor-pointer text-white font-bold rounded hover:bg-red-700 transition-colors">
      Get Started
    </button>
  </div>
</div>

      
    </>
  )
}

export default Input
