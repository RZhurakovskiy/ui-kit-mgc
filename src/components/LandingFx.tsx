'use client';

import { useEffect } from 'react';
import { loadMG } from '@/kit/runtime/load';
import type { Density, ThemePreference } from '@/kit/types';

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Эффекты стартовой страницы: параллакс по скроллу, док, сравнение, сцена, витрина. */
export function LandingFx({ route }: { route: string }) {
  useEffect(() => {
    const root = document.getElementById('dx-page');
    if (!root) return;
    const clean: Array<() => void> = [];
    const still = reduce();

    const on = (el: EventTarget, name: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      el.addEventListener(name, fn, opts);
      clean.push(() => el.removeEventListener(name, fn, opts));
    };

    root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const amp = Number(el.dataset.parallax) || 0;
      const tick = () => {
        if (still) return;
        const rect = el.getBoundingClientRect();
        const shift = ((rect.top + rect.height / 2 - innerHeight / 2) / innerHeight) * amp;
        el.style.setProperty('--py', `${shift.toFixed(1)}px`);
      };
      on(window, 'scroll', tick, { passive: true });
      tick();
    });

    const dock = root.querySelector<HTMLElement>('[data-dock]');
    if (dock) {
      const links = [...dock.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
      const sections = links
        .map((a) => document.getElementById(a.getAttribute('href')!.slice(1)))
        .filter((s): s is HTMLElement => !!s);
      const ring = dock.querySelector<SVGCircleElement>('.ln-ring circle');
      const tick = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        if (ring) ring.style.strokeDashoffset = String((1 - p) * 94);
        let current = sections[0];
        sections.forEach((s) => {
          if (s.getBoundingClientRect().top < 140) current = s;
        });
        links.forEach((a) => a.setAttribute('aria-current', current && a.hash === `#${current.id}` ? 'true' : 'false'));
      };
      on(window, 'scroll', tick, { passive: true });
      tick();
      const top = dock.querySelector('[data-dock-top]');
      if (top) on(top, 'click', () => window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }));
    }

    const compare = root.querySelector<HTMLElement>('[data-compare]');
    if (compare) {
      const range = compare.querySelector('input');
      const set = (v: number) => compare.style.setProperty('--cut', `${v}%`);
      if (range) {
        set(Number(range.value));
        on(range, 'input', () => set(Number(range.value)));
        if (!still) {
          let dir = -0.35;
          let id = 0;
          let touched = false;
          const stop = () => { touched = true; cancelAnimationFrame(id); };
          on(range, 'pointerdown', stop);
          const step = () => {
            if (touched) return;
            let v = Number(range.value) + dir;
            if (v < 28 || v > 78) dir *= -1;
            v = Math.min(78, Math.max(28, v));
            range.value = String(v);
            set(v);
            id = requestAnimationFrame(step);
          };
          id = requestAnimationFrame(step);
          clean.push(() => cancelAnimationFrame(id));
        }
      }
    }

    const scene = root.querySelector<HTMLElement>('[data-scene]');
    if (scene) {
      const steps = [...scene.querySelectorAll<HTMLElement>('[data-step]')];
      const screens = [...scene.querySelectorAll<HTMLElement>('[data-screen]')];
      const pick = (i: number) => {
        screens.forEach((s) => s.toggleAttribute('data-on', s.dataset.screen === String(i)));
        steps.forEach((s) => s.toggleAttribute('data-on', s.dataset.step === String(i)));
      };
      pick(0);
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (hit) pick(Number((hit.target as HTMLElement).dataset.step));
        }, { rootMargin: '-40% 0px -40% 0px', threshold: [0.2, 0.6] });
        steps.forEach((s) => io.observe(s));
        clean.push(() => io.disconnect());
      }
    }

    root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (still || !Number.isFinite(target)) { el.textContent = String(target); return; }
      const started = { ok: false };
      const run = () => {
        if (started.ok) return;
        started.ok = true;
        const t0 = performance.now();
        const frame = (now: number) => {
          const k = Math.min(1, (now - t0) / 700);
          el.textContent = String(Math.round(target * (1 - (1 - k) ** 3)));
          if (k < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) { run(); io.disconnect(); }
        });
        io.observe(el);
        clean.push(() => io.disconnect());
      } else run();
    });

    const chip = root.querySelector<HTMLElement>('[data-live]');
    if (chip && !still) {
      let n = Number(chip.textContent) || 148;
      const timer = window.setInterval(() => {
        n = Math.min(156, Math.max(142, n + (Math.random() > 0.5 ? 1 : -1)));
        chip.textContent = String(n);
      }, 1600);
      clean.push(() => window.clearInterval(timer));
    }

    const grid = root.querySelector<HTMLElement>('[data-gallery]');
    const light = root.querySelector<HTMLDialogElement>('#ln-light');
    if (grid && light) {
      const cards = [...grid.querySelectorAll<HTMLElement>('[data-card]')];
      let index = 0;
      const show = (i: number) => {
        const visible = cards.filter((c) => !c.hidden);
        if (!visible.length) return;
        index = (i + visible.length) % visible.length;
        const card = visible[index];
        const title = light.querySelector('[data-light-title]');
        const text = light.querySelector('[data-light-text]');
        const link = light.querySelector<HTMLAnchorElement>('[data-light-link]');
        if (title) title.textContent = card.dataset.title || '';
        if (text) text.textContent = card.dataset.text || '';
        if (link) link.href = card.dataset.href || '/components/button';
        if (!light.open) light.showModal();
      };
      on(grid, 'click', (e) => {
        const t = e.target as HTMLElement;
        const filter = t.closest<HTMLButtonElement>('[data-filter]');
        if (filter) {
          const name = filter.dataset.filter || 'all';
          grid.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === filter)));
          cards.forEach((c) => { c.hidden = name !== 'all' && c.dataset.group !== name; });
          return;
        }
        const card = t.closest<HTMLElement>('[data-card]');
        if (card) show(cards.filter((c) => !c.hidden).indexOf(card));
      });
      const prev = light.querySelector('[data-light-prev]');
      const next = light.querySelector('[data-light-next]');
      if (prev) on(prev, 'click', () => show(index - 1));
      if (next) on(next, 'click', () => show(index + 1));
    }

    loadMG().then((MG) => {
      const modes = root.querySelector('[data-modes]');
      if (!modes) return;
      const sync = () => {
        modes.querySelectorAll<HTMLButtonElement>('[data-set-theme]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.setTheme === MG.theme.get())));
        modes.querySelectorAll<HTMLButtonElement>('[data-set-density]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.setDensity === MG.density.get())));
      };
      sync();
      on(modes, 'click', (e) => {
        const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-set-theme],[data-set-density]');
        if (!b) return;
        if (b.dataset.setTheme) MG.theme.set(b.dataset.setTheme as ThemePreference);
        if (b.dataset.setDensity) MG.density.set(b.dataset.setDensity as Density);
        sync();
      });
      on(document, 'mg:theme', sync);
    });

    return () => clean.forEach((fn) => fn());
  }, [route]);

  return null;
}
