import React from 'react'

function Cards() {
  return (
    <div className="bg-black w-full py-10">
      <h1 className="text-white text-3xl ml-[50px] mb-6">More reasons to join</h1>

      <div className="flex justify-center items-center gap-6 flex-wrap px-4">
        {/* Card 1 */}
        <div className="relative bg-gray-800 rounded-2xl h-[300px] w-[300px] p-6 text-white flex flex-col justify-center items-center text-center">
          <h2 className="text-xl font-bold mb-2">Enjoy on your TV</h2>
          <p className="text-sm text-gray-300">
            Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.
          </p>
          <div className="absolute bottom-4 right-4 text-4xl text-gray-400">📺</div>
        </div>

        {/* Card 2 */}
        <div className="relative bg-gray-800 rounded-2xl h-[300px] w-[300px] p-6 text-white flex flex-col justify-center items-center text-center">
          <h2 className="text-xl font-bold mb-2">Download to watch offline</h2>
          <p className="text-sm text-gray-300">
            Save your favorites and always have something to watch — even without internet.
          </p>
          <div className="absolute bottom-4 right-4 text-4xl text-gray-400">⬇️</div>
        </div>

        {/* Card 3 */}
        <div className="relative bg-gray-800 rounded-2xl h-[300px] w-[300px] p-6 text-white flex flex-col justify-center items-center text-center">
          <h2 className="text-xl font-bold mb-2">Watch everywhere</h2>
          <p className="text-sm text-gray-300">
            Stream on your phone, tablet, laptop, and TV — anytime, anywhere.
          </p>
          <div className="absolute bottom-4 right-4 text-4xl text-gray-400">📱</div>
        </div>

        {/* Card 4 */}
        <div className="relative bg-gray-800 rounded-2xl h-[300px] w-[300px] p-6 text-white flex flex-col justify-center items-center text-center">
          <h2 className="text-xl font-bold mb-2">Create profiles for kids</h2>
          <p className="text-sm text-gray-300">
            Send kids on adventures with their favorite characters in a space made just for them.
          </p>
          <div className="absolute bottom-4 right-4 text-4xl text-gray-400">🌟</div>
        </div>
      </div>
    </div>
  )
}

export default Cards
