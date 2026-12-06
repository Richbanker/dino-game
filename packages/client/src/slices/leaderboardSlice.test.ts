import reducer, { fetchLeaderboardThunk } from './leaderboardSlice'

const cacheKey = 'dino-game-leaderboard-cache-v1'

describe('leaderboard offline cache', () => {
  afterEach(() => {
    window.localStorage.removeItem(cacheKey)
  })

  const networkFailure = () =>
    fetchLeaderboardThunk.rejected(new Error('Failed to fetch'), 'offline', undefined)

  it.each([
    '{}',
    '{"entries":null}',
    '{"entries":[null]}',
    '{"entries":[{"data":{"name":"Player","score":"10"}}]}',
  ])('ignores a malformed snapshot: %s', raw => {
    window.localStorage.setItem(cacheKey, raw)

    const state = reducer(undefined, networkFailure())

    expect(state.fetchStatus).toBe('error')
    expect(state.entries).toEqual([])
    expect(state.dataSource).toBe('network')
  })

  it('restores a valid snapshot when the network is unavailable', () => {
    const entries = [{ data: { name: 'Player', score: 10 } }]
    window.localStorage.setItem(cacheKey, JSON.stringify({ entries }))

    const state = reducer(undefined, networkFailure())

    expect(state.fetchStatus).toBe('success')
    expect(state.dataSource).toBe('cache')
    expect(state.entries).toEqual(entries)
    expect(state.total).toBe(1)
  })
})
