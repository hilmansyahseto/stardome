// BAGIAN: VISUAL — semua gambar dibuat lewat kode (placeholder pixel-art ala Stardew).
// Nanti ganti dengan file PNG di /public/assets lalu load di Boot.ts. Nama key tetap sama.
import Phaser from 'phaser';

type G = Phaser.GameObjects.Graphics;
const rect = (g: G, c: number, x: number, y: number, w: number, h: number) => { g.fillStyle(c, 1); g.fillRect(x, y, w, h); };

function make(scene: Phaser.Scene, key: string, w: number, h: number, draw: (g: G) => void) {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  draw(g); g.generateTexture(key, w, h); g.destroy();
}

const CHAR = [
  '................', '.....hhhhhh.....', '....hhhhhhhh....', '....hssssssh....',
  '....hsesseh.....', '.....ssssss.....', '....bbbbbbbb....', '...sbbbbbbbbs...',
  '...sbbbbbbbbs...', '....bbbbbbbb....', '....pppppppp....', '....pppppppp....',
  '....pp....pp....', '....pp....pp....', '...kkk....kkk...', '................',
];
function drawChar(scene: Phaser.Scene, key: string, pal: Record<string, number>) {
  make(scene, key, 16, 16, g => {
    CHAR.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch] !== undefined) rect(g, pal[ch], x, y, 1, 1); }));
  });
}

export function makeTextures(scene: Phaser.Scene) {
  const dots = (g: G, c: number, pts: number[][]) => pts.forEach(([x, y]) => rect(g, c, x, y, 1, 1));
  make(scene, 'grass1', 16, 16, g => { rect(g, 0x5aa84a, 0, 0, 16, 16); dots(g, 0x4a9a3c, [[3, 4], [10, 2], [12, 11], [5, 12]]); });
  make(scene, 'grass2', 16, 16, g => { rect(g, 0x5eae4e, 0, 0, 16, 16); dots(g, 0x6fc05e, [[2, 9], [9, 5], [13, 13]]); });
  make(scene, 'path', 16, 16, g => { rect(g, 0xc9a66b, 0, 0, 16, 16); dots(g, 0xb8935a, [[2, 3], [8, 9], [12, 4], [5, 13]]); });
  make(scene, 'water', 16, 16, g => { rect(g, 0x3a7bd5, 0, 0, 16, 16); dots(g, 0x6fa8f0, [[2, 4], [3, 4], [9, 10], [10, 10]]); });
  make(scene, 'tree', 16, 24, g => {
    rect(g, 0x6b4423, 6, 15, 4, 9); rect(g, 0x2f7d32, 2, 2, 12, 12); rect(g, 0x2f7d32, 0, 5, 16, 7);
    rect(g, 0x3f9d42, 4, 3, 5, 3); rect(g, 0x256428, 3, 11, 10, 3);
  });
  make(scene, 'flower', 16, 16, g => {
    rect(g, 0x2f7d32, 7, 8, 2, 6); rect(g, 0xff7fa3, 5, 5, 6, 4); rect(g, 0xff7fa3, 7, 3, 2, 8); rect(g, 0xffe066, 7, 6, 2, 2);
  });
  make(scene, 'pot', 8, 8, g => { rect(g, 0xb5651d, 1, 4, 6, 4); rect(g, 0xff7fa3, 2, 1, 4, 3); rect(g, 0xffe066, 3, 2, 2, 1); });
  make(scene, 'sign', 16, 20, g => { rect(g, 0x6b4423, 7, 8, 2, 12); rect(g, 0xd9b27c, 1, 1, 14, 9); rect(g, 0x6b4423, 3, 4, 10, 1); rect(g, 0x6b4423, 3, 6, 7, 1); });
  make(scene, 'foundation', 48, 16, g => { rect(g, 0xa08060, 2, 4, 44, 12); rect(g, 0x806040, 2, 4, 44, 2); dots(g, 0x806040, [[10, 10], [20, 12], [32, 9], [40, 12]]); });
  const house = (g: G, oy: number, chimney: boolean) => {
    if (chimney) rect(g, 0x7a7a7a, 34, 0, 6, 14);
    for (let i = 0; i < 12; i++) { const w = 12 + i * 3; rect(g, 0xb23a3a, Math.floor((48 - w) / 2), oy + i, w, 1); }
    rect(g, 0xd9b27c, 4, oy + 12, 40, 28); rect(g, 0xc29a62, 4, oy + 12, 40, 2);
    rect(g, 0x6b4423, 20, oy + 24, 10, 16); rect(g, 0x9fd3ff, 8, oy + 20, 8, 8); rect(g, 0x9fd3ff, 34, oy + 20, 8, 8);
  };
  make(scene, 'house1', 48, 40, g => house(g, 0, false));
  make(scene, 'house2', 48, 48, g => { house(g, 8, true); rect(g, 0x6b4423, 7, 44, 10, 3); rect(g, 0xff7fa3, 8, 42, 2, 2); rect(g, 0xffe066, 12, 42, 2, 2); });
  drawChar(scene, 'player', { h: 0x3b2a20, s: 0xf2c9a0, e: 0x111111, b: 0x3a6ea5, p: 0x4a4a6a, k: 0x2a2a2a });
  drawChar(scene, 'npc1', { h: 0xcccccc, s: 0xe8b88a, e: 0x111111, b: 0xc0507a, p: 0x5a4a3a, k: 0x2a2a2a });
  drawChar(scene, 'npc2', { h: 0x222222, s: 0xd9a77a, e: 0x111111, b: 0x4a8a4a, p: 0x6a5a3a, k: 0x2a2a2a });
  drawChar(scene, 'npc3', { h: 0x7a3b1d, s: 0xf2c9a0, e: 0x111111, b: 0xe0a030, p: 0x3a4a6a, k: 0x2a2a2a });
}
