// BAGIAN: DATA DUNIA — peta, kavling, tetangga. Ubah di sini tanpa menyentuh logika.
export const TILE = 16;
export const MAP_W = 40;
export const MAP_H = 30;
export const DUES = 3;          // iuran (koin game, bukan uang asli)
export const DUES_EVERY = 30;   // tiap 30 hari game
export const HOUSE_COST = [5, 12]; // biaya naik level 0->1, 1->2
export const DECOR_COST = 2;
export const MAX_DECOR = 3;

export interface PlotDef { id: number; x: number; y: number; w: number; h: number; npcOwner?: string; npcLevel?: number }
export const PLOTS: PlotDef[] = [
  { id: 1, x: 5, y: 4, w: 7, h: 6 },
  { id: 2, x: 16, y: 4, w: 7, h: 6, npcOwner: 'Bu Sari', npcLevel: 2 },
  { id: 3, x: 27, y: 4, w: 7, h: 6, npcOwner: 'Pak Joko', npcLevel: 1 },
  { id: 4, x: 5, y: 19, w: 7, h: 6 },
  { id: 5, x: 16, y: 19, w: 7, h: 6, npcOwner: 'Mbak Rina', npcLevel: 1 },
  { id: 6, x: 27, y: 19, w: 7, h: 6 },
];

export const PATH_ROWS = [14, 15];
export const PATH_COLS = [19, 20];

export const NPCS = [
  { name: 'Bu Sari', x: 19, y: 11, lines: ['Selamat pagi! Kampung ini makin ramai ya.', 'Bunga di pinggir jalan bisa dijual, lho.'] },
  { name: 'Pak Joko', x: 30, y: 11, lines: ['Iuran kampung cuma 3 koin tiap 30 hari.', 'Rumahku masih sederhana, tapi nyaman.'] },
  { name: 'Mbak Rina', x: 19, y: 17, lines: ['Kalau kavlingmu kosong, ambil saja satu!', 'Hiasi rumahmu dengan pot bunga.'] },
];

export const FLOWERS: [number, number][] = [[3, 13], [10, 16], [24, 13], [33, 16], [12, 12], [29, 12], [14, 17], [26, 17]];
