import {
  applyTheme,
  getStoredTheme,
  setStoredTheme,
  THEME_STORAGE_KEY,
} from './theme'

describe('theme preferences', () => {
  const root = document.documentElement
  const originalTheme = root.getAttribute('data-theme')
  const originalClass = root.getAttribute('class')

  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY)
  })

  afterEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY)
    if (originalTheme === null) root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', originalTheme)
    if (originalClass === null) root.removeAttribute('class')
    else root.setAttribute('class', originalClass)
  })

  it('round-trips a supported theme', () => {
    setStoredTheme('ocean')
    expect(getStoredTheme()).toBe('ocean')
  })

  it('ignores an unsupported stored value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'unknown')
    expect(getStoredTheme()).toBeNull()
  })

  it('removes the dark class when returning to the light theme', () => {
    applyTheme('ocean')
    expect(root.dataset.theme).toBe('ocean')
    expect(root.classList.contains('dark')).toBe(true)
    applyTheme('light')
    expect(root.dataset.theme).toBe('light')
    expect(root.classList.contains('dark')).toBe(false)
  })
})
