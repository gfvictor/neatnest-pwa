import { containerLabel, parseContainerLabel, plural, simplify } from './text'

describe('text', () => {
  it('chooses between singular and plural', () => {
    expect(plural(1, 'objeto', 'objetos')).toBe('1 objeto')
    expect(plural(0, 'objeto', 'objetos')).toBe('0 objetos')
  })

  it('ignores accents and case', () => {
    expect(simplify('Xícara de CAFÉ')).toBe('xicara de cafe')
  })

  it('keeps the container label the same after parsing it', () => {
    for (const label of ['Armário 1', 'Caixa 0', 'Caixa 01', 'Gaveta', 'Caixa 2 B', '12'])
      expect(containerLabel(parseContainerLabel(label))).toBe(label)
  })

  it('splits the number out of the container label', () => {
    expect(parseContainerLabel(' Guarda-roupa  12 ')).toEqual({ name: 'Guarda-roupa', number: 12 })
    expect(parseContainerLabel('Caixa 01')).toEqual({ name: 'Caixa 01', number: null })
    expect(parseContainerLabel('Caixa 99999999999')).toEqual({
      name: 'Caixa 99999999999',
      number: null,
    })
  })
})
