// Global hareket: istemcide bir kez, ilk sayfa başlamadan önce çalışır.
import { startDrape } from './drape';
import { startUI } from './ui';

export function setupMotion() {
  startDrape();
  startUI();
}
