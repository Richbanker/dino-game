import React from 'react'
import { render, screen } from '@testing-library/react'
import { FieldError } from './field'

describe('FieldError', () => {
  it('does not render an alert for missing messages', () => {
    const { rerender } = render(<FieldError errors={[]} />)
    expect(screen.queryByRole('alert')).toBeNull()
    rerender(<FieldError errors={[undefined, {}, { message: '' }]} />)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('renders a single message without an empty list', () => {
    render(<FieldError errors={[undefined, { message: 'Required' }]} />)
    expect(screen.getByRole('alert').textContent).toBe('Required')
    expect(screen.queryByRole('list')).toBeNull()
  })

  it('renders multiple messages and preserves explicit children', () => {
    const { rerender } = render(
      <FieldError errors={[{ message: 'Required' }, {}, { message: 'Too short' }]} />,
    )
    expect(screen.getAllByRole('listitem').map(item => item.textContent)).toEqual([
      'Required',
      'Too short',
    ])
    rerender(<FieldError errors={[{ message: 'Required' }]}>Custom error</FieldError>)
    expect(screen.getByRole('alert').textContent).toBe('Custom error')
  })
})
