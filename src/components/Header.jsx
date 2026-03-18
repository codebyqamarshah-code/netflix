import React from 'react'
import banner from '../assets/banner.jpg'
import Nav from '../Components/Nav'

function Header() {
  return (
    <div
     
    
    
      className="relative w-full h-[600px] bg-cover  bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${banner})` }}>

        <Nav />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Centered Text */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center gap-6">
        <h1 className="text-gray-100 text-4xl md:text-6xl font-bold leading-tight">
          Unlimited movies, <br /> TV shows, and more
        </h1>

        <p className="font-semibold text-gray-100 text-xl md:text-2xl">
          Starts at Rs 250. Cancel anytime.
        </p>

        <p className="text-gray-100 text-base md:text-xl max-w-[700px]">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-2 w-full max-w-[700px]">
          <input
            type="text"
            placeholder="Email address"
            className="border border-gray-400 bg-transparent h-[50px] w-full md:w-[400px] placeholder:text-lg text-white px-4 rounded"
          />
          <button className="bg-red-600 h-[50px] border-0 outline-0  w-full md:w-[200px] text-white font-bold rounded">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header
