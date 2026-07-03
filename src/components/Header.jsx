import { useState } from 'react'

export default function Header({ query, setQuery, onSearch, unit, setUnit }) {
  const [focused, setFocused] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <header className="navbar glass">
      <div className="navbar-brand">
        <div className="logo-badge">
          <svg width="22" height="22" viewBox="0 0 48 48" fill="none">
            <path
              d="M35 32H15a8 8 0 0 1-1-15.94A11 11 0 0 1 35 19.1 7.5 7.5 0 0 1 35 32Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
        <span className="brand-title">Weather Forecast</span>
      </div>

      <form
        className={`search-form ${focused ? 'search-form-focused' : ''}`}
        onSubmit={submit}
      >
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle cx="11" cy="11" r="7" stroke="#64748B" strokeWidth="2" />
          <line
            x1="16.5"
            y1="16.5"
            x2="21"
            y2="21"
            stroke="#64748B"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search city (e.g., Kathmandu, London, Tokyo)"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="unit-toggle">
        <button
          className={unit === 'C' ? 'unit-active' : ''}
          onClick={() => setUnit('C')}
          type="button"
        >
          °C
        </button>
        <button
          className={unit === 'F' ? 'unit-active' : ''}
          onClick={() => setUnit('F')}
          type="button"
        >
          °F
        </button>
      </div>
    </header>
  )
}
