import type Phaser from 'phaser'

export class Hud {
  private readonly text: Phaser.GameObjects.Text

  constructor (scene: Phaser.Scene) {
    this.text = scene.add.text(8, 8, '', {
      fontFamily: 'monospace',
      color: '#f8fafc',
      fontSize: '16px'
    })
    this.text.setDepth(10)
  }

  update (playerHealth: number, enemyHealth: number, status: string): void {
    this.text.setText([
      `Player HP: ${playerHealth}`,
      `Enemy HP: ${enemyHealth}`,
      '',
      status,
      'Move: Arrows / WASD',
      'Attack: Space when adjacent'
    ])
  }
}
