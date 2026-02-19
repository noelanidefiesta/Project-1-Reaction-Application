import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from '../pages/HomePage.jsx'

function renderHome() {
  render(<HomePage />)
}

describe('HomePage', () => {
  it('shows a heading and a search input', () => {
    renderHome()
    expect(screen.getByRole('heading', { name: /Search for a city/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/City name/i)).toBeInTheDocument()
  })

  it('disables Search until query has at least 2 characters', async () => {
    const user = userEvent.setup()
    renderHome()

    const input = screen.getByLabelText(/City name/i)
    const button = screen.getByRole('button', { name: /Search/i })

    expect(button).toBeDisabled()
    await user.type(input, 'N')
    expect(button).toBeDisabled()
    await user.type(input, 'Y')
    expect(button).toBeEnabled()
  })
})
