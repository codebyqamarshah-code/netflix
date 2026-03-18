import React from 'react'
import logo from '../assets/logo.png'

function Nav() {
  return (
    <>

   <div className='flex justify-center items-center'>
    <img src={logo} className='w-40 z-10'  />

    <button className='w-[100px] h-[40px] z-10 ml-[700px] cursor-pointer bg-red-600 text-white font-bold text-xl'>Sign Up </button>
   </div>
      
    </>
  )
}

export default Nav
