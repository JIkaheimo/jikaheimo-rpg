import { Character } from './character'
import { createStats } from './stats'

export class Player extends Character {
  constructor () {
    super('player', 'Scout', createStats(12, 4), { x: 1, y: 1 })
  }
}
