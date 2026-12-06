// BAGIAN: PROGRAM UTAMA (core) — data simpan & event bus.
import Phaser from 'phaser';

export interface SaveData {
  v: number; coins: number; day: number;
  plotId: number | null; houseLevel: number; decor: number; lastDuesDay: number;
}
const KEY = 'stardome_save_v1';
const fresh = (): SaveData => ({ v: 1, coins: 10, day: 1, plotId: null, houseLevel: 0, decor: 0, lastDuesDay: 1 });

function load(): SaveData {
  try { const r = localStorage.getItem(KEY); if (r) return { ...fresh(), ...JSON.parse(r) }; } catch { /* abaikan */ }
  return fresh();
}
export const game = { data: load() };
export const bus = new Phaser.Events.EventEmitter();
export function persist() { try { localStorage.setItem(KEY, JSON.stringify(game.data)); } catch { /* abaikan */ } }
export function resetGame() { game.data = fresh(); persist(); }
