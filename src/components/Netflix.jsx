import React, { useEffect, useState } from 'react'

const API_URL = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=431551206af27af683edeb1333cb2f55&page=1'
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280'

function Netflix() {
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        if (Array.isArray(data.results)) {
          setMovies(data.results)
        } else {
          throw new Error('Unexpected response format')
        }
      } catch (err) {
        console.error('Fetch error:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  return (
    <div className="bg-black text-white py-10 px-4 md:px-20">
      <h2 className="text-3xl font-bold mb-6 text-left">Popular Movies</h2>

      {loading ? (
        <p className="text-gray-400 text-center">Loading movies...</p>
      ) : error ? (
        <p className="text-red-500 text-center">Error: {error}</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform duration-300"
            >
              <img
                src={movie.poster_path ? `${IMG_PATH}${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.title}
                className="w-full h-[300px] object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{movie.title}</h3>
                <p className="text-sm text-gray-400">Rating: {movie.vote_average}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Netflix
