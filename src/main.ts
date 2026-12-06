import Phaser from 'phaser';
import { Boot } from './scenes/Boot';
import { Village } from './scenes/Village';
import { HUD } from './scenes/HUD';

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 360,
  height: 640,
  backgroundColor: '#214d38',
  pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [Boot, Village, HUD],
});
