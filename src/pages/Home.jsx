import { useEffect, useState } from 'react'
import CountryCard from '../components/CountryCard'
import '../styles/App.css'

function Home() {
  const [query, setQuery] = useState('india')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        )

        if (!response.ok) {
          throw new Error('Country not found')
        }

        const data = await response.json()

        setCountries(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (query.trim() !== '') {
      fetchCountries()
    }
  }, [query])

  return (
    <div className="home">

      <input
        type="text"
        placeholder="Search country..."
        className="search-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <div className="country-grid">

        {countries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}

      </div>
    </div>
  )
}

export default Home