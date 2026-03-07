import { describe, expect, it } from 'vitest'
import { GridMap } from '../src/systems/grid-map'

describe('GridMap', () => {
  it('moves inside bounds and blocks movement outside map', () => {
    const map = new GridMap(3, 3)
    const origin = { x: 1, y: 1 }

    expect(map.move(origin, 1, 0)).toEqual({ x: 2, y: 1 })
    expect(map.move({ x: 0, y: 0 }, -1, 0)).toEqual({ x: 0, y: 0 })
    expect(map.move({ x: 2, y: 2 }, 0, 1)).toEqual({ x: 2, y: 2 })
  })
})
