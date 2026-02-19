import React from 'react'

export default function SearchForm({ value, onChange, onSubmit, disabled }) {
  return (
    <form
      className="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <label className="sr-only" htmlFor="city-query">City name</label>
      <input
        id="city-query"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Try: Nairobi, Kingston, Brooklyn"
        autoComplete="off"
        disabled={disabled}
      />
      <button type="submit" disabled={disabled || value.trim().length < 2}>
        Search
      </button>
    </form>
  )
}
