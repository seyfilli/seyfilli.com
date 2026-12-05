// Arayüz etkileşimleri: görünürken oynayan videolar (durdurma düğmesiyle), iş listesinde imleci
// izleyen önizleme, düğmelerde imlecin girdiği taraftan kapanan perde dolgusu, YouTube kapağı.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

/** [data-autoplay] videolar ekrandayken oynar; kullanıcı durdurursa kendiliğinden tekrar başlamaz. */
function videos() {
  onPage(() => {
    const list = [...document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]')];
    if (!list.length) return;
    const reduced = prefersReducedMotion();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (v.dataset.user === 'paused' || reduced) continue;
        if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
        else v.pause();
      }
    }, { threshold: 0.25 });
    list.forEach((v) => io.observe(v));
    const toggles = [...document.querySelectorAll<HTMLButtonElement>('[data-video-toggle]')];
    const handlers = toggles.map((b) => {
      const v = b.parentElement?.querySelector('video');
      const sync = () => { const playing = !!v && !v.paused; b.setAttribute('aria-pressed', String(!playing)); b.querySelector('span')!.textContent = playing ? 'Durdur' : 'Oynat'; };
      const click = () => {
        if (!v) return;
        if (v.paused) { v.dataset.user = ''; v.play().catch(() => {}); } else { v.dataset.user = 'paused'; v.pause(); }
      };
      b.addEventListener('click', click);
      v?.addEventListener('play', sync); v?.addEventListener('pause', sync);
      sync();
      return () => { b.removeEventListener('click', click); v?.removeEventListener('play', sync); v?.removeEventListener('pause', sync); };
    });
    return () => { io.disconnect(); handlers.forEach((h) => h()); };
  });
}

/** İş listesi: imleci izleyen önizleme (yalnız ince imleçte). Dokunmatikte satır içi küçük görsel CSS ile. */
function indexPreview() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>('[data-index]');
    const box = document.querySelector<HTMLElement>('[data-preview]');
    if (!list || !box || isTouch()) return;
    const imgs = [...box.querySelectorAll<HTMLImageElement>('img')];
    const x = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3.out' });
    const y = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3.out' });
    let shown = false;
    const show = (slug: string) => {
      imgs.forEach((im) => im.classList.toggle('is-on', im.dataset.slug === slug));
      if (!shown) gsap.to(box, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.out, overwrite: 'auto' });
      shown = true;
    };
    const hide = () => {
      if (!shown) return;
      shown = false;
      gsap.to(box, { autoAlpha: 0, clipPath: 'inset(0% 50% 0% 50%)', duration: 0.45, ease: ease.inOut, overwrite: 'auto' });
    };
    const move = (e: PointerEvent) => {
      x(e.clientX - box.offsetWidth * 0.5); y(e.clientY - box.offsetHeight * 0.55);
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-slug]');
      if (row) show(row.dataset.slug!); else hide();
    };
    gsap.set(box, { autoAlpha: 0, clipPath: 'inset(0% 50% 0% 50%)' });
    list.addEventListener('pointermove', move);
    list.addEventListener('pointerleave', hide);
    // İmleç sabitken sayfa kayarsa önizleme takılı kalmasın.
    const st = ScrollTrigger.create({ trigger: list, start: 'top bottom', end: 'bottom top', onUpdate: () => {
      if (!shown) return;
      const r = box.getBoundingClientRect();
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height * 0.55);
      if (!el || !list.contains(el)) hide();
    } });
    return () => { list.removeEventListener('pointermove', move); list.removeEventListener('pointerleave', hide); st.kill(); };
  });
}

/** Düğme: perde paneli imlecin girdiği taraftan kapanır (fill). Dokunmatik ve azaltılmış harekette CSS halleder. */
function buttonDrape() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const side = (e: PointerEvent) => { const r = btn.getBoundingClientRect(); return e.clientX - r.left < r.width / 2 ? '0% 50%' : '100% 50%'; };
      const open = (origin: string) => { btn.classList.add('is-filled'); gsap.to(fill, { scaleX: 1, transformOrigin: origin, duration: 0.55, ease: ease.soft, overwrite: true }); };
      const close = (origin: string) => { btn.classList.remove('is-filled'); gsap.to(fill, { scaleX: 0, transformOrigin: origin, duration: 0.45, ease: ease.soft, overwrite: true }); };
      const enter = (e: PointerEvent) => open(side(e));
      const leave = (e: PointerEvent) => close(side(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');
      btn.addEventListener('pointerenter', enter); btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus); btn.addEventListener('blur', blur);
      off.push(() => { btn.removeEventListener('pointerenter', enter); btn.removeEventListener('pointerleave', leave); btn.removeEventListener('focus', focus); btn.removeEventListener('blur', blur); });
    });
    return () => off.forEach((f) => f());
  });
}

/** YouTube: tıklanana kadar yalnız kapak görseli (hız ve gizlilik), sonra youtube-nocookie. */
function youtube() {
  onPage(() => {
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLButtonElement>('[data-yt]').forEach((b) => {
      const click = () => {
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
        f.title = b.getAttribute('aria-label') || 'Video';
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.className = 'yt__frame';
        b.replaceWith(f);
      };
      b.addEventListener('click', click);
      off.push(() => b.removeEventListener('click', click));
    });
    return () => off.forEach((f) => f());
  });
}

/** Menü (telefon): tam ekran katman, Esc kapatır, odak içeride kalır. */
function menu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const panel = document.getElementById('menu');
    if (!btn || !panel) return;
    const links = () => [...panel.querySelectorAll<HTMLElement>('a, button')];
    const set = (open: boolean) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('span')!.textContent = open ? 'Kapat' : 'Menü';
      panel.hidden = !open;
      document.documentElement.classList.toggle('menu-open', open);
      if (open) {
        links()[0]?.focus();
        if (!prefersReducedMotion()) gsap.fromTo(panel.querySelectorAll('li'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: ease.out, stagger: 0.05 });
      }
    };
    const click = () => set(btn.getAttribute('aria-expanded') !== 'true');
    const key = (e: KeyboardEvent) => {
      if (panel.hidden) return;
      if (e.key === 'Escape') { set(false); btn.focus(); }
      if (e.key === 'Tab') {
        const l = [btn, ...links()]; const i = l.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); l[l.length - 1].focus(); }
        else if (!e.shiftKey && i === l.length - 1) { e.preventDefault(); l[0].focus(); }
      }
    };
    btn.addEventListener('click', click);
    document.addEventListener('keydown', key);
    panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
    return () => { btn.removeEventListener('click', click); document.removeEventListener('keydown', key); document.documentElement.classList.remove('menu-open'); };
  });
}

/** Üst köşe çerçevesi aşağı kaydırırken çekilir, yukarı kaydırınca döner. */
function frameAway() {
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    document.documentElement.classList.toggle('scrolled', y > 80);
    last = y;
  });
}

export function startUI() {
  videos();
  indexPreview();
  buttonDrape();
  youtube();
  menu();
  frameAway();
}
