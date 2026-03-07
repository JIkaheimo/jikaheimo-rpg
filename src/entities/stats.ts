export interface Stats {
  maxHealth: number
  health: number
  attack: number
}

export const createStats = (maxHealth: number, attack: number): Stats => ({
  maxHealth,
  health: maxHealth,
  attack
})
