import reducer, { startGame, finishGame, playAgain, goToMenu } from './gameSlice'

describe('gameSlice', () => {
  it('starts in the menu without a score', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({
      phase: 'start',
      lastScore: 0,
    })
  })

  it('starts, finishes and restarts a game', () => {
    const playing = reducer(undefined, startGame())
    expect(playing.phase).toBe('playing')

    const finished = reducer(playing, finishGame(150))
    expect(finished).toEqual({ phase: 'game_over', lastScore: 150 })

    const restarted = reducer(finished, playAgain())
    expect(restarted.phase).toBe('playing')
    expect(reducer(restarted, finishGame(0))).toEqual({
      phase: 'game_over',
      lastScore: 0,
    })
  })

  it('returns to the menu after a completed game', () => {
    const finished = reducer(reducer(undefined, startGame()), finishGame(20))
    expect(reducer(finished, goToMenu()).phase).toBe('start')
  })
})
