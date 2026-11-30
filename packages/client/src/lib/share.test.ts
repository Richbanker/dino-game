import { share } from './share'

describe('share', () => {
  const data = { title: 'Dino', text: 'Score: 10' }
  const original = Object.getOwnPropertyDescriptor(navigator, 'share')

  function setShare(value: unknown) {
    Object.defineProperty(navigator, 'share', { configurable: true, value })
  }

  afterEach(() => {
    if (original) {
      Object.defineProperty(navigator, 'share', original)
    } else {
      Reflect.deleteProperty(navigator, 'share')
    }
  })

  it('returns false when native sharing is unavailable', async () => {
    setShare(undefined)
    await expect(share(data)).resolves.toBe(false)
  })

  it('returns true after a successful native share', async () => {
    const nativeShare = jest.fn().mockResolvedValue(undefined)
    setShare(nativeShare)
    await expect(share(data)).resolves.toBe(true)
    expect(nativeShare).toHaveBeenCalledWith(data)
  })

  it('returns false when native sharing is cancelled or rejected', async () => {
    setShare(jest.fn().mockRejectedValue(new Error('cancelled')))
    await expect(share(data)).resolves.toBe(false)
  })
})
