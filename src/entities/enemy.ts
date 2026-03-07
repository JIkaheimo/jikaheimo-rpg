import { Character, type GridPosition } from './character'
import { createStats } from './stats'

export class Enemy extends Character {
  constructor (position: GridPosition) {
    super('enemy-slime', 'Mire Slime', createStats(8, 2), position)
  }
}
