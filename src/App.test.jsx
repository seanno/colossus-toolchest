import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('renders', () => {
  render(<App />)
  expect(screen.getByRole('main')).toBeTruthy()
})
