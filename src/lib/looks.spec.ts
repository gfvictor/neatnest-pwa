import { hueAt, sceneFor } from './looks'

describe('looks', () => {
  it('draws each room according to its name', () => {
    expect(sceneFor('Cozinha')).toBe('kitchen')
    expect(sceneFor('QUARTO DA SAYO')).toBe('bedroom')
    expect(sceneFor('Área de Serviço')).toBe('laundry')
    expect(sceneFor('Sala de estar')).toBe('living')
    expect(sceneFor('Sala de Reunião')).toBe('office')
    expect(sceneFor('Salão')).toBe('shelf')
    expect(sceneFor('Corredor')).toBe('shelf')
  })

  it('repeats the four colours', () => {
    expect([0, 1, 2, 3, 4].map(hueAt)).toEqual(['yellow', 'blue', 'green', 'pink', 'yellow'])
  })
})
