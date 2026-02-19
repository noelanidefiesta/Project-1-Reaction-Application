import React from 'react'

export default function Loading({ label = 'Loading...' }) {
  return (
    <div role="status" aria-live="polite" className="card">
      <div className="loading">{label}</div>
    </div>
  )
}
