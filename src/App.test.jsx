import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

test('shows the Get started heading', () => {
  render(<App />)
  expect(screen.getAllByText(/Get started/i).length).toBeGreaterThan(0)
})
