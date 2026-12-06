import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { StartScreen } from './StartScreen'
import { GameOverScreen } from './GameOverScreen'

describe('Game screens', () => {
  it('starts the game using the named start button', () => {
    const onStart = jest.fn()
    render(<StartScreen onStart={onStart} />)

    fireEvent.click(screen.getByRole('button', { name: 'Начать' }))

    expect(onStart).toHaveBeenCalledTimes(1)
  })

  it.each([0, 42])('displays the final score %i', score => {
    render(<GameOverScreen score={score} onPlayAgain={jest.fn()} onGoToMenu={jest.fn()} />)

    expect(screen.getByText('Результат: ' + score)).toBeDefined()
  })

  it('routes replay and menu buttons to their respective callbacks', () => {
    const onPlayAgain = jest.fn()
    const onGoToMenu = jest.fn()
    render(<GameOverScreen score={42} onPlayAgain={onPlayAgain} onGoToMenu={onGoToMenu} />)

    fireEvent.click(screen.getByRole('button', { name: 'Сыграть ещё' }))
    expect(onPlayAgain).toHaveBeenCalledTimes(1)
    expect(onGoToMenu).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'В меню' }))
    expect(onGoToMenu).toHaveBeenCalledTimes(1)
    expect(onPlayAgain).toHaveBeenCalledTimes(1)
  })
})
