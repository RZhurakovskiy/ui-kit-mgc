'use client';

import { useEffect, useRef } from 'react';
import { loadMG } from '@/kit/runtime/load';
import type { Density, ThemePreference } from '@/kit/types';

const ic = (n: string) => `<svg class="mg-ic"><use href="#i-${n}"/></svg>`;

/* Меню строится на ванильном компоненте кита (data-mg="menu"): React его содержимое не трогает. */
const MENU_HTML = `
  <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" data-menu-trigger aria-label="Тема и плотность"><svg class="mg-ic" data-theme-ic><use href="#i-monitor"/></svg></button>
  <div class="mg-menu mg-glass-3" popover data-align="end">
    <div class="mg-menu-label">Тема</div>
    <button class="mg-menu-item" role="menuitemradio" data-group="theme" data-theme-set="system" aria-checked="true">${ic('monitor')}Системная</button>
    <button class="mg-menu-item" role="menuitemradio" data-group="theme" data-theme-set="light" aria-checked="false">${ic('sun')}Светлая</button>
    <button class="mg-menu-item" role="menuitemradio" data-group="theme" data-theme-set="dark" aria-checked="false">${ic('moon')}Тёмная</button>
    <div class="mg-menu-sep"></div>
    <div class="mg-menu-label">Плотность</div>
    <button class="mg-menu-item" role="menuitemradio" data-group="density" data-density-set="comfortable" aria-checked="true">Обычная</button>
    <button class="mg-menu-item" role="menuitemradio" data-group="density" data-density-set="compact" aria-checked="false">Компактная</button>
    <button class="mg-menu-item" role="menuitemradio" data-group="density" data-density-set="terminal" aria-checked="false">Терминал<span class="mg-menu-hint">крупно</span></button>
  </div>`;

export function ThemeMenu() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let off = () => {};
    loadMG().then((MG) => {
      const root = ref.current;
      if (!root) return;
      MG.init(root);

      const sync = () => {
        const t = MG.theme.get();
        root.querySelectorAll<HTMLElement>('[data-theme-set]').forEach((i) => i.setAttribute('aria-checked', String(i.dataset.themeSet === t)));
        root.querySelectorAll<HTMLElement>('[data-density-set]').forEach((i) => i.setAttribute('aria-checked', String(i.dataset.densitySet === MG.density.get())));
        root.querySelector('[data-theme-ic] use')?.setAttribute('href', t === 'system' ? '#i-monitor' : t === 'light' ? '#i-sun' : '#i-moon');
      };
      const onSelect = (e: Event) => {
        const it = (e as CustomEvent).detail?.item as HTMLElement | undefined;
        if (!it || !root.contains(it)) return;
        if (it.dataset.themeSet) MG.theme.set(it.dataset.themeSet as ThemePreference);
        if (it.dataset.densitySet) MG.density.set(it.dataset.densitySet as Density);
        sync();
      };
      document.addEventListener('mg:select', onSelect);
      document.addEventListener('mg:theme', sync);
      sync();
      off = () => {
        document.removeEventListener('mg:select', onSelect);
        document.removeEventListener('mg:theme', sync);
      };
    });
    return () => off();
  }, []);

  return <div ref={ref} data-mg="menu" dangerouslySetInnerHTML={{ __html: MENU_HTML }} />;
}
