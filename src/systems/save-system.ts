import type { Character } from '../entities/character'

export interface SaveSnapshot {
  playerHealth: number
  enemyHealth: number
}

export class SaveSystem {
  save (player: Character, enemy: Character): SaveSnapshot {
    return {
      playerHealth: player.stats.health,
      enemyHealth: enemy.stats.health
    }
  }
}
