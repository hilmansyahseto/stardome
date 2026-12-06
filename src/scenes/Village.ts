// BAGIAN: PROGRAM UTAMA — peta kampung, pemain, kavling, tetangga.
import Phaser from 'phaser';
import { TILE, MAP_W, MAP_H, PLOTS, NPCS, FLOWERS, PATH_ROWS, PATH_COLS, HOUSE_COST, DECOR_COST, MAX_DECOR } from '../data/world';
import { game, bus, persist } from '../core/state';
import { advanceDay, DAY_MS } from '../core/clock';

const SPEED = 70;

export class Village extends Phaser.Scene {
  private player!: Phaser.GameObjects.Image;
  private blocked = new Set<string>();
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private dragOrigin: Phaser.Math.Vector2 | null = null;
  private dir = new Phaser.Math.Vector2();
  private plotObjs: Phaser.GameObjects.GameObject[] = [];
  private flowers: { img: Phaser.GameObjects.Image; on: boolean }[] = [];
  private talk = 0;

  constructor() { super('Village'); }

  create() {
    this.blocked.clear(); this.plotObjs = []; this.flowers = [];
    const key = (x: number, y: number) => `${x},${y}`;
    const isPath = (x: number, y: number) => PATH_ROWS.includes(y) || PATH_COLS.includes(x);

    // tanah
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
      const edge = x === 0 || y === 0 || x === MAP_W - 1 || y === MAP_H - 1;
      const tex = edge ? 'water' : isPath(x, y) ? 'path' : (x + y * 3) % 5 === 0 ? 'grass2' : 'grass1';
      this.add.image(x * TILE, y * TILE, tex).setOrigin(0).setDepth(0);
      if (edge) this.blocked.add(key(x, y));
    }
    // pohon (posisi tetap, bukan di kavling/jalan)
    const rnd = new Phaser.Math.RandomDataGenerator(['stardome']);
    for (let i = 0; i < 70; i++) {
      const x = rnd.between(1, MAP_W - 2), y = rnd.between(1, MAP_H - 2);
      const inPlot = PLOTS.some(p => x >= p.x - 1 && x <= p.x + p.w && y >= p.y - 1 && y <= p.y + p.h);
      if (inPlot || isPath(x, y) || this.blocked.has(key(x, y))) continue;
      this.blocked.add(key(x, y));
      this.add.image(x * TILE, (y + 1) * TILE, 'tree').setOrigin(0, 1).setDepth((y + 1) * TILE);
    }
    // garis batas kavling
    PLOTS.forEach(p => this.add.rectangle(p.x * TILE, p.y * TILE, p.w * TILE, p.h * TILE).setOrigin(0).setStrokeStyle(1, 0xffffff, 0.45).setDepth(1));
    this.renderPlots();
    // bunga
    FLOWERS.forEach(([x, y]) => this.flowers.push({ img: this.add.image(x * TILE, y * TILE, 'flower').setOrigin(0).setDepth(y * TILE), on: true }));
    // tetangga
    NPCS.forEach((n, i) => {
      this.add.image(n.x * TILE, n.y * TILE, `npc${i + 1}`).setOrigin(0).setDepth((n.y + 1) * TILE);
      this.blocked.add(key(n.x, n.y));
    });
    // pemain
    this.player = this.add.image(20 * TILE, 16 * TILE + 8, 'player').setOrigin(0.5, 1);
    this.cameras.main.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE).setZoom(3).startFollow(this.player, true, 0.15, 0.15);

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      if (Phaser.Math.Distance.Between(p.x, p.y, this.scale.width - 50, this.scale.height - 50) < 50) return;
      this.dragOrigin = new Phaser.Math.Vector2(p.x, p.y);
    });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (!p.isDown || !this.dragOrigin) return;
      const v = new Phaser.Math.Vector2(p.x - this.dragOrigin.x, p.y - this.dragOrigin.y);
      this.dir = v.length() > 10 ? v.normalize() : new Phaser.Math.Vector2();
    });
    this.input.on('pointerup', () => { this.dragOrigin = null; this.dir.set(0, 0); });

    const act = () => this.doAction();
    bus.on('action', act);
    this.events.once('shutdown', () => bus.off('action', act));
    this.time.addEvent({
      delay: DAY_MS, loop: true,
      callback: () => { advanceDay(); this.flowers.forEach(f => { f.on = true; f.img.setVisible(true); }); this.renderPlots(); },
    });
    this.scene.launch('HUD');
  }

  update(_t: number, delta: number) {
    let vx = this.dir.x, vy = this.dir.y;
    if (this.cursors.left.isDown) vx = -1; else if (this.cursors.right.isDown) vx = 1;
    if (this.cursors.up.isDown) vy = -1; else if (this.cursors.down.isDown) vy = 1;
    if (!vx && !vy) return;
    const len = Math.hypot(vx, vy) || 1;
    const step = (SPEED * delta) / 1000;
    this.tryMove(this.player.x + (vx / len) * step, this.player.y);
    this.tryMove(this.player.x, this.player.y + (vy / len) * step);
    this.player.setDepth(this.player.y);
    if (vx) this.player.setFlipX(vx < 0);
  }

  private tryMove(nx: number, ny: number) {
    const tx = Math.floor(nx / TILE), ty = Math.floor((ny - 2) / TILE);
    if (this.blocked.has(`${tx},${ty}`)) return;
    this.player.setPosition(nx, ny);
  }

  private say(t: string) { bus.emit('msg', t); }

  private doAction() {
    const d = game.data, px = this.player.x, py = this.player.y - 6;
    const f = this.flowers.find(f => f.on && Phaser.Math.Distance.Between(px, py, f.img.x + 8, f.img.y + 8) < 20);
    if (f) { f.on = false; f.img.setVisible(false); d.coins++; persist(); bus.emit('coins'); return this.say('Kamu memetik bunga dan menjualnya: +1 koin'); }
    const ni = NPCS.findIndex(n => Phaser.Math.Distance.Between(px, py, n.x * TILE + 8, n.y * TILE + 8) < 28);
    if (ni >= 0) { const n = NPCS[ni]; return this.say(`${n.name}: ${n.lines[this.talk++ % n.lines.length]}`); }
    const p = PLOTS.find(p => px >= p.x * TILE && px < (p.x + p.w) * TILE && py >= p.y * TILE && py < (p.y + p.h) * TILE);
    if (!p) return this.say('Dekati kavling, tetangga, atau bunga lalu tekan AKSI.');
    if (p.npcOwner) return this.say(`Kavling milik ${p.npcOwner}.`);
    if (d.plotId === null) { d.plotId = p.id; d.lastDuesDay = d.day; persist(); this.renderPlots(); return this.say('Selamat! Kavling gratis ini sekarang milikmu.'); }
    if (d.plotId !== p.id) return this.say('Satu akun satu hunian. Kamu sudah punya kavling.');
    if (d.houseLevel < 2) {
      const c = HOUSE_COST[d.houseLevel];
      if (d.coins < c) return this.say(`Butuh ${c} koin untuk membangun/naik level rumah.`);
      d.coins -= c; d.houseLevel++; persist(); bus.emit('coins'); this.renderPlots();
      return this.say(d.houseLevel === 1 ? 'Rumah pertamamu berdiri!' : 'Rumahmu naik level!');
    }
    if (d.decor < MAX_DECOR) {
      if (d.coins < DECOR_COST) return this.say(`Pot bunga ${DECOR_COST} koin. Petik bunga dulu!`);
      d.coins -= DECOR_COST; d.decor++; persist(); bus.emit('coins'); this.renderPlots();
      return this.say('Pot bunga dipasang.');
    }
    this.say('Rumahmu sudah lengkap untuk versi awal.');
  }

  private renderPlots() {
    this.plotObjs.forEach(o => o.destroy()); this.plotObjs = [];
    const d = game.data;
    PLOTS.forEach(p => {
      const cx = (p.x + p.w / 2) * TILE, base = (p.y + p.h - 1) * TILE;
      let tex = 'sign', owner = '';
      if (p.npcOwner) { tex = p.npcLevel === 2 ? 'house2' : 'house1'; owner = p.npcOwner; }
      else if (d.plotId === p.id) { tex = ['foundation', 'house1', 'house2'][d.houseLevel]; owner = 'Kamu'; }
      const img = this.add.image(cx, base, tex).setOrigin(0.5, 1).setDepth(base);
      this.plotObjs.push(img);
      if (owner) this.plotObjs.push(this.add.text(cx, base - img.height - 2, owner, { fontFamily: 'monospace', fontSize: '6px', color: '#fff', stroke: '#000', strokeThickness: 2 }).setOrigin(0.5, 1).setResolution(4).setDepth(9999));
      if (d.plotId === p.id) for (let i = 0; i < d.decor; i++) this.plotObjs.push(this.add.image(cx - 20 + i * 20, base + 6, 'pot').setDepth(base + 7));
    });
  }
}
