// BAGIAN: PROGRAM UTAMA (core) — waktu game & iuran bulanan.
import { game, bus, persist } from './state';
import { DUES, DUES_EVERY } from '../data/world';

export const DAY_MS = 45000; // 1 hari game = 45 detik

export function advanceDay() {
  const d = game.data;
  d.day++;
  let msg = `Hari ke-${d.day}`;
  if (d.plotId !== null && d.day - d.lastDuesDay >= DUES_EVERY) {
    if (d.coins >= DUES) { d.coins -= DUES; d.lastDuesDay = d.day; msg += ` · iuran ${DUES} koin dibayar`; }
    else msg += ' · koin kurang untuk iuran!';
  }
  persist();
  bus.emit('coins');
  bus.emit('msg', msg);
}
