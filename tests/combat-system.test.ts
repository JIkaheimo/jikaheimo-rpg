import { describe, expect, it } from 'vitest'
import { Enemy } from '../src/entities/enemy'
import { Player } from '../src/entities/player'
import { CombatSystem } from '../src/systems/combat-system'

describe('CombatSystem', () => {
  it('deals attack damage and reports defender defeat', () => {
    const combat = new CombatSystem()
    const player = new Player()
    const enemy = new Enemy({ x: 0, y: 0 })

    const first = combat.attack(player, enemy)
    expect(first.damage).toBe(4)
    expect(first.defenderHealth).toBe(4)
    expect(first.defenderDefeated).toBe(false)

    const second = combat.attack(player, enemy)
    expect(second.defenderHealth).toBe(0)
    expect(second.defenderDefeated).toBe(true)
  })
})
