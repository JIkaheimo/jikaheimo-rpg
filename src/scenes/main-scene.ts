import Phaser from 'phaser'
import { Enemy } from '../entities/enemy'
import { Player } from '../entities/player'
import { CombatSystem } from '../systems/combat-system'
import { GridMap } from '../systems/grid-map'
import { Hud } from '../ui/hud'

const TILE_SIZE = 48

export class MainScene extends Phaser.Scene {
  private readonly map = new GridMap(10, 8)
  private readonly player = new Player()
  private readonly enemy = new Enemy({ x: 6, y: 4 })
  private readonly combatSystem = new CombatSystem()
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private keys!: Record<string, Phaser.Input.Keyboard.Key>
  private playerSprite!: Phaser.GameObjects.Rectangle
  private enemySprite!: Phaser.GameObjects.Rectangle
  private hud!: Hud
  private status = 'Explore the ruins. Defeat the slime.'

  constructor () {
    super('main-scene')
  }

  create (): void {
    this.drawMap()

    this.playerSprite = this.add.rectangle(0, 0, TILE_SIZE - 6, TILE_SIZE - 6, 0x22d3ee)
    this.enemySprite = this.add.rectangle(0, 0, TILE_SIZE - 6, TILE_SIZE - 6, 0xf97316)
    this.hud = new Hud(this)

    this.cursors = this.input.keyboard!.createCursorKeys()
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,SPACE') as Record<string, Phaser.Input.Keyboard.Key>

    this.refreshSprites()
    this.refreshHud()
  }

  update (): void {
    if (!this.player.isAlive() || !this.enemy.isAlive()) {
      return
    }

    const moved =
      this.tryMove(-1, 0, this.cursors.left, this.keys.A) ||
      this.tryMove(1, 0, this.cursors.right, this.keys.D) ||
      this.tryMove(0, -1, this.cursors.up, this.keys.W) ||
      this.tryMove(0, 1, this.cursors.down, this.keys.S)

    if (!moved && Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) {
      this.tryAttack()
    }
  }

  private drawMap (): void {
    for (let y = 0; y < this.map.height; y++) {
      for (let x = 0; x < this.map.width; x++) {
        const color = (x + y) % 2 === 0 ? 0x334155 : 0x1e293b
        this.add.rectangle(
          x * TILE_SIZE + TILE_SIZE / 2,
          y * TILE_SIZE + TILE_SIZE / 2,
          TILE_SIZE,
          TILE_SIZE,
          color
        ).setStrokeStyle(1, 0x0f172a)
      }
    }
  }

  private tryMove (
    deltaX: number,
    deltaY: number,
    arrowKey: Phaser.Input.Keyboard.Key,
    altKey: Phaser.Input.Keyboard.Key
  ): boolean {
    if (!Phaser.Input.Keyboard.JustDown(arrowKey) && !Phaser.Input.Keyboard.JustDown(altKey)) {
      return false
    }

    const next = this.map.move(this.player.position, deltaX, deltaY)

    if (this.enemy.isAlive() && next.x === this.enemy.position.x && next.y === this.enemy.position.y) {
      this.status = 'The slime blocks your path. Press Space to strike.'
      this.refreshHud()
      return true
    }

    this.player.position = next
    this.status = 'You move cautiously through the ruins.'

    if (this.isAdjacent()) {
      this.status = 'Enemy in range. Press Space to attack.'
    }

    this.refreshSprites()
    this.refreshHud()
    return true
  }

  private tryAttack (): void {
    if (!this.isAdjacent()) {
      this.status = 'No target in range.'
      this.refreshHud()
      return
    }

    const strike = this.combatSystem.attack(this.player, this.enemy)
    this.status = `${strike.attacker} hits ${strike.defender} for ${strike.damage}.`

    if (strike.defenderDefeated) {
      this.enemySprite.setFillStyle(0x475569)
      this.status = 'The Mire Slime dissolves. You survive this prototype quest!'
      this.refreshHud()
      return
    }

    const counter = this.combatSystem.attack(this.enemy, this.player)
    this.status += ` ${counter.defender} loses ${counter.damage} HP in the counterattack.`

    if (!this.player.isAlive()) {
      this.status = 'You have fallen in the ruins. Refresh to retry.'
      this.playerSprite.setFillStyle(0x7f1d1d)
    }

    this.refreshHud()
  }

  private isAdjacent (): boolean {
    const dx = Math.abs(this.player.position.x - this.enemy.position.x)
    const dy = Math.abs(this.player.position.y - this.enemy.position.y)
    return this.enemy.isAlive() && dx + dy === 1
  }

  private refreshSprites (): void {
    this.playerSprite.setPosition(
      this.player.position.x * TILE_SIZE + TILE_SIZE / 2,
      this.player.position.y * TILE_SIZE + TILE_SIZE / 2
    )

    this.enemySprite.setPosition(
      this.enemy.position.x * TILE_SIZE + TILE_SIZE / 2,
      this.enemy.position.y * TILE_SIZE + TILE_SIZE / 2
    )
  }

  private refreshHud (): void {
    this.hud.update(this.player.stats.health, this.enemy.stats.health, this.status)
  }
}
