// BAGIAN: UI — koin, hari, pesan, tombol Aksi.
import Phaser from 'phaser';
import { game, bus } from '../core/state';

export class HUD extends Phaser.Scene {
  private coins!: Phaser.GameObjects.Text;
  private day!: Phaser.GameObjects.Text;
  private msg!: Phaser.GameObjects.Text;
  private msgBg!: Phaser.GameObjects.Rectangle;
  private hideTimer?: Phaser.Time.TimerEvent;

  constructor() { super('HUD'); }

  create() {
    const w = this.scale.width, h = this.scale.height;
    const style = { fontFamily: 'monospace', fontSize: '16px', color: '#fff8e0', stroke: '#2a1a0a', strokeThickness: 3 };
    this.add.rectangle(0, 0, w, 36, 0x2a1a0a, 0.55).setOrigin(0);
    this.coins = this.add.text(10, 8, '', style);
    this.day = this.add.text(w - 10, 8, '', style).setOrigin(1, 0);

    this.msgBg = this.add.rectangle(w / 2, h - 110, w - 24, 44, 0x2a1a0a, 0.8).setVisible(false);
    this.msg = this.add.text(w / 2, h - 110, '', { ...style, fontSize: '13px', align: 'center', wordWrap: { width: w - 40 } }).setOrigin(0.5);

    const bx = w - 50, by = h - 50;
    const btn = this.add.circle(bx, by, 32, 0xe0a030).setStrokeStyle(4, 0x6b4423).setInteractive({ useHandCursor: true });
    this.add.text(bx, by, 'AKSI', { ...style, fontSize: '14px' }).setOrigin(0.5);
    btn.on('pointerdown', () => { btn.setScale(0.92); bus.emit('action'); });
    btn.on('pointerup', () => btn.setScale(1));
    btn.on('pointerout', () => btn.setScale(1));
    this.input.keyboard?.on('keydown-E', () => bus.emit('action'));
    this.input.keyboard?.on('keydown-SPACE', () => bus.emit('action'));

    const refresh = () => { this.coins.setText(`Koin: ${game.data.coins}`); this.day.setText(`Hari ${game.data.day}`); };
    const say = (t: string) => {
      this.msg.setText(t); this.msgBg.setVisible(true);
      this.hideTimer?.remove();
      this.hideTimer = this.time.delayedCall(3200, () => { this.msg.setText(''); this.msgBg.setVisible(false); });
    };
    bus.on('coins', refresh); bus.on('msg', say);
    this.events.once('shutdown', () => { bus.off('coins', refresh); bus.off('msg', say); });
    refresh();
    say('Jalan: geser layar / panah. Dekati kavling lalu tekan AKSI.');
  }
}
