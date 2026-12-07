import { emptyProfileForm, mapUserToProfileForm } from './mappers'

describe('mapUserToProfileForm', () => {
  it('normalizes missing and null fields to empty strings', () => {
    const result = mapUserToProfileForm({
      first_name: null,
      phone: null,
      email: null,
      display_name: null,
    })

    expect(result).toEqual(emptyProfileForm)
    expect(result).not.toBe(emptyProfileForm)
  })

  it('preserves form values and supports the legacy displayName field', () => {
    expect(
      mapUserToProfileForm({
        first_name: 'Ada',
        second_name: 'Lovelace',
        phone: '+1234567890',
        email: 'ada@example.test',
        displayName: 'Ada L.',
      })
    ).toEqual({
      first_name: 'Ada',
      second_name: 'Lovelace',
      phone: '+1234567890',
      email: 'ada@example.test',
      display_name: 'Ada L.',
    })
  })

  it('prefers the explicit display_name even when it is empty', () => {
    expect(mapUserToProfileForm({ display_name: '', displayName: 'legacy' }).display_name).toBe('')
    expect(mapUserToProfileForm({ display_name: 'new', displayName: 'legacy' }).display_name).toBe('new')
  })
})
