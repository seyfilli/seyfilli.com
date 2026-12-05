// Perde sürücüsü: sitenin tek imzası. Tek bir durum (open: 0 kapalı → 1 açık) ve kaydırma,
// iki yan paneli (pile pile) toplar; boştayken pileler imleçle hafifçe salınır.
// Yükleyici çıkışı ve sayfa geçişleri de bu sürücüyü kullanır.
import { gsap } from 'gsap';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion, setLoaderExit, setLoaderFormat, setTransition } from '../engine';

const state = { open: 0, swing: 0 };      // swing: hareket sırasında pilelerin savrulması
let scrollK = 0;                           // 0 sayfa başı → 1 bir ekran aşağı
let pointer = { x: 0.5, aimX: 0.5 };
let els: { root: HTMLElement; l: HTMLElement; r: HTMLElement; pleatsL: HTMLElement[]; pleatsR: HTMLElement[] } | null = null;

const px = (v: string) => {
  // CSS'teki clamp() değerini piksele çevir (gizli ölçüm elemanı ile).
  const probe = document.createElement('div');
  probe.style.cssText = `position:absolute;visibility:hidden;width:${v}`;
  document.body.appendChild(probe);
  const w = probe.getBoundingClientRect().width;
  probe.remove();
  return w;
};
let heroW = 120, restW = 20;
const measure = () => {
  heroW = px('var(--drape-hero)');
  restW = px('var(--drape-rest)');
};

function apply(t = 0) {
  if (!els) return;
  const half = innerWidth / 2 + 2;
  const heroPage = document.querySelector('[data-drape="hero"]') ? 1 : 0;
  const openW = heroPage ? gsap.utils.interpolate(heroW, restW, scrollK) : restW;
  const w = gsap.utils.interpolate(half, openW, state.open);
  const s = w / half;
  els.l.style.transform = `scaleX(${s})`;
  els.r.style.transform = `scaleX(${s})`;
  // Pileler: üstten asılı, alt uç salınır. Boşta küçük, açılıp kapanırken büyük.
  const wind = (pointer.x - 0.5) * 2;      // -1 sol … 1 sağ
  const idleAmp = prefersReducedMotion() ? 0 : 0.55;
  const amp = idleAmp + state.swing * 3.2;
  const sway = (list: HTMLElement[], dir: number) => {
    for (let i = 0; i < list.length; i++) {
      const a = Math.sin(t * 0.9 + i * 0.75) * amp + wind * dir * 0.9 * (prefersReducedMotion() ? 0 : 1);
      list[i].style.transform = `skewX(${a.toFixed(3)}deg)`;
    }
  };
  sway(els.pleatsL, 1);
  sway(els.pleatsR, -1);
}

const tick = (t: number) => {
  pointer.x += (pointer.aimX - pointer.x) * 0.04;
  apply(t);
};

/** Perdeyi aç / kapat. */
const to = (open: number, duration: number) =>
  gsap.timeline()
    .to(state, { open, duration, ease: ease.inOut }, 0)
    .fromTo(state, { swing: 0 }, { swing: 1, duration: duration * 0.45, ease: 'sine.out', yoyo: true, repeat: 1 }, 0);

export function startDrape() {
  const root = document.getElementById('drape');
  if (!root) return;
  els = {
    root,
    l: root.querySelector('.drape__panel--l')!,
    r: root.querySelector('.drape__panel--r')!,
    pleatsL: [...root.querySelectorAll<HTMLElement>('.drape__panel--l .pleat')],
    pleatsR: [...root.querySelectorAll<HTMLElement>('.drape__panel--r .pleat')],
  };
  measure();
  addEventListener('resize', () => { measure(); apply(); }, { passive: true });
  if (!isTouch()) addEventListener('pointermove', (e) => { pointer.aimX = e.clientX / innerWidth; }, { passive: true });
  onScroll(({ y, velocity }) => {
    scrollK = gsap.utils.clamp(0, 1, y / (innerHeight * 0.9));
    if (isTouch()) pointer.aimX = 0.5 + gsap.utils.clamp(-0.5, 0.5, velocity / 60);
  });
  gsap.ticker.add(tick);
  apply();

  // Oturumda ikinci ziyaret: yükleyici yok, perde doğrudan açılır.
  if (document.documentElement.classList.contains('no-loader')) {
    document.getElementById('loader')?.remove();
    if (prefersReducedMotion()) state.open = 1; else void to(1, 1.05);
  }

  // Yükleyici: kapalı perdenin önünde ölçü şeridi sayar (0 → 320 cm), sonra perde açılır.
  setLoaderFormat((p) => `${String(Math.round(p * 3.2)).padStart(3, '0')}`);
  setLoaderExit((loader) => {
    const tl = gsap.timeline();
    tl.to(loader.querySelectorAll('[data-loader-out]'), { yPercent: -120, autoAlpha: 0, duration: 0.5, ease: ease.inOut, stagger: 0.04 });
    tl.to(loader.querySelector('.loader__tape'), { scaleX: 0, transformOrigin: '50% 50%', duration: 0.5, ease: ease.inOut }, '<');
    tl.add(() => { void to(1, 1.25); }, '-=0.2');
    tl.to({}, { duration: 0.35 }); // perde açılırken kahraman yazısı başlar
    return tl;
  });

  // Sayfa geçişi: perde kapanır, yeni sayfa arkada yüklenir, perde yeniden açılır.
  setTransition({
    leave: () => to(0, 0.85),
    enter: () => to(1, 1.05),
  });

  // Hareket azaltılmışsa ya da yükleyici yoksa perdeyi açık başlat.
  onPage(({ intro }) => {
    // Kahraman yazısı ilk karede boyanır (LCP), yalnız konumu perdeyle birlikte yükselir.
    const rise = [...document.querySelectorAll<HTMLElement>('[data-rise]')];
    if (rise.length && !prefersReducedMotion()) {
      gsap.set(rise, { yPercent: 14, y: 24 });
      intro.add(gsap.to(rise, { yPercent: 0, y: 0, duration: 1.4, ease: ease.out, stagger: 0.07 }), 0);
    }
    if (prefersReducedMotion()) { state.open = 1; state.swing = 0; }
    measure();
    apply();
  });
}
