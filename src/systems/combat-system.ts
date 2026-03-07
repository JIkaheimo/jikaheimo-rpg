import type { Character } from '../entities/character'

export interface CombatRoundResult {
  attacker: string
  defender: string
  damage: number
  defenderHealth: number
  defenderDefeated: boolean
}

export class CombatSystem {
  attack (attacker: Character, defender: Character): CombatRoundResult {
    const damage = attacker.stats.attack
    defender.stats.health = Math.max(0, defender.stats.health - damage)

    return {
      attacker: attacker.name,
      defender: defender.name,
      damage,
      defenderHealth: defender.stats.health,
      defenderDefeated: defender.stats.health === 0
    }
  }
}
