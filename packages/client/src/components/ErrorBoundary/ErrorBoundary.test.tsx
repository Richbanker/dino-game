import React from 'react'
import { render, screen } from '@testing-library/react'
import { ErrorBoundary } from './index'

function Broken(): React.ReactElement {
  throw new Error('Test render failure')
}

describe('ErrorBoundary', () => {
  it('renders children when they do not throw', () => {
    render(<ErrorBoundary><p>Healthy content</p></ErrorBoundary>)
    expect(screen.getByText('Healthy content')).toBeTruthy()
    expect(screen.queryByRole('heading', { name: '500' })).toBeNull()
  })

  it('replaces failed children with the error screen', () => {
    const log = jest.spyOn(console, 'error').mockImplementation(() => {})
    try {
      render(
        <ErrorBoundary>
          <p>Healthy content</p>
          <Broken />
        </ErrorBoundary>,
      )
      expect(screen.getByRole('heading', { name: '500' })).toBeTruthy()
      expect(screen.queryByText('Healthy content')).toBeNull()
      expect(log).toHaveBeenCalled()
    } finally {
      log.mockRestore()
    }
  })
})
