// BAGIAN: PROGRAM UTAMA — memuat aset lalu masuk ke kampung.
import Phaser from 'phaser';
import { makeTextures } from '../visual/textures';

export class Boot extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    makeTextures(this);
    this.scene.start('Village');
  }
}
