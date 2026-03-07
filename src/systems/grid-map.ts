import type { GridPosition } from '../entities/character'

export class GridMap {
  readonly width: number
  readonly height: number

  constructor (width: number, height: number) {
    this.width = width
    this.height = height
  }

  isInside (position: GridPosition): boolean {
    return position.x >= 0 && position.y >= 0 && position.x < this.width && position.y < this.height
  }

  move (origin: GridPosition, deltaX: number, deltaY: number): GridPosition {
    const next = {
      x: origin.x + deltaX,
      y: origin.y + deltaY
    }

    if (!this.isInside(next)) {
      return origin
    }

    return next
  }
}
