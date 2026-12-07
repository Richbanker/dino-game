import { MAX_AVATAR_MB, validateAvatarFile } from './avatar.utils'

describe('validateAvatarFile', () => {
  const maxBytes = MAX_AVATAR_MB * 1024 * 1024

  it('accepts an image at the size limit', () => {
    const file = new File([new Uint8Array(maxBytes)], 'avatar.png', {
      type: 'image/png',
    })

    expect(validateAvatarFile(file)).toEqual({ ok: true })
  })

  it('rejects an image one byte over the size limit', () => {
    const file = new File([new Uint8Array(maxBytes + 1)], 'avatar.png', {
      type: 'image/png',
    })

    expect(validateAvatarFile(file).ok).toBe(false)
  })

  it('rejects a file with a non-image MIME type despite its extension', () => {
    const file = new File(['not an image'], 'avatar.png', {
      type: 'text/plain',
    })

    expect(validateAvatarFile(file).ok).toBe(false)
  })
})
