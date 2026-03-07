import Phaser from 'phaser'
import { MainScene } from '../scenes/main-scene'

export const createGame = (parent: string): Phaser.Game => new Phaser.Game({
  type: Phaser.AUTO,
  width: 480,
  height: 384,
  parent,
  backgroundColor: '#020617',
  pixelArt: true,
  scene: [MainScene]
})
