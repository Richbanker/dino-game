import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { LeaderboardPage } from '.'
import { useSelector } from '@/store'
import { selectLeaderboardEntries } from '@/slices/leaderboardSlice'

jest.mock('@/store', () => ({
  useDispatch: () => jest.fn(),
  useSelector: jest.fn(),
}))

jest.mock('@/slices/leaderboardSlice', () => ({
  fetchLeaderboardThunk: jest.fn(),
  resetLeaderboard: jest.fn(),
  selectLeaderboardDataSource: jest.fn(),
  selectLeaderboardEntries: jest.fn(),
  selectLeaderboardError: jest.fn(),
  selectLeaderboardLoading: jest.fn(),
  selectLeaderboardHasMore: jest.fn(),
}))

it('keeps the leaderboard columns and player results in the same accessible table', () => {
  const mockUseSelector = useSelector as jest.Mock
  mockUseSelector.mockImplementation(selector =>
    selector === selectLeaderboardEntries ? [{ data: { name: 'Игрок 1', score: 42 } }] : undefined
  )

  render(<LeaderboardPage />)

  const table = within(screen.getByRole('table', { name: 'Таблица лидеров' }))
  expect(screen.getAllByRole('table')).toHaveLength(1)
  expect(table.getByRole('columnheader', { name: 'Счёт' }).getAttribute('scope')).toBe('col')
  expect(table.getByRole('cell', { name: '42' })).toBeDefined()
})
