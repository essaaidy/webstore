import { useState } from 'react'
import axios from 'axios'

function JokeGenerator() {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchJoke = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get('https://api.jokes.one/jokes/random')
      setJoke(response.data.contents.jokes[0].joke)
    } catch (err) {
      setError('Failed to fetch joke. Try again!')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">😂 Joke Generator</h2>
      
      {joke && (
        <div className="bg-white rounded-lg p-6 mb-6 shadow-md">
          <p className="text-gray-800 text-lg font-semibold">{joke}</p>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center text-white mb-6">
          <div className="inline-block animate-spin">⏳</div>
          <p className="mt-2">Loading joke...</p>
        </div>
      )}

      <button
        onClick={fetchJoke}
        disabled={loading}
        className="w-full bg-white text-purple-600 font-bold py-3 rounded-lg hover:bg-gray-100 disabled:opacity-50 transition-all duration-200"
      >
        {loading ? 'Loading...' : 'Get a Joke'}
      </button>

      <p className="text-white text-sm text-center mt-4">
        Click the button to get a random joke!
      </p>
    </div>
  )
}

export default JokeGenerator