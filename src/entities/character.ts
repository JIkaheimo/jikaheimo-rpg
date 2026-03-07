import type { Stats } from './stats'

export interface GridPosition {
  x: number
  y: number
}

export class Character {
  readonly id: string
  readonly name: string
  readonly stats: Stats
  position: GridPosition

  constructor (id: string, name: string, stats: Stats, position: GridPosition) {
    this.id = id
    this.name = name
    this.stats = stats
    this.position = position
  }

  isAlive (): boolean {
    return this.stats.health > 0
  }
}
