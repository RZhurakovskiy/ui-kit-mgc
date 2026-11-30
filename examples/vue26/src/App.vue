<script lang="ts">
/* Composition API через @vue/composition-api: composables useTheme, useDensity, useToast. */
import { defineComponent, ref } from '@vue/composition-api';
import { useDensity, useTheme, useToast } from '@/kit/vue26/composition';
import type { MgSelectOption } from '@/kit/vue26';
import OptionsDemo from './OptionsDemo.vue';

export default defineComponent({
  name: 'App',
  components: { OptionsDemo },
  setup() {
    const { theme, resolvedTheme, setTheme } = useTheme();
    const { density, setDensity } = useDensity();
    const { toast } = useToast();

    const area = ref<string | number | null>('weld');
    const areas: MgSelectOption[] = [
      { value: 'asm', label: 'Сборка' },
      { value: 'weld', label: 'Сварка' },
      { value: 'paint', label: 'Покраска' },
    ];
    const qty = ref(12);
    const note = ref('');
    const showExtra = ref(false);
    const lastMenu = ref('');

    function onMenu(e: CustomEvent<{ value: string }>) {
      lastMenu.value = e.detail.value;
    }

    return {
      theme, resolvedTheme, setTheme, density, setDensity, toast,
      area, areas, qty, note, showExtra, lastMenu, onMenu,
      themes: ['system', 'light', 'dark'] as const,
      densities: ['comfortable', 'compact', 'terminal'] as const,
    };
  },
});
</script>

<template>
  <div class="app">
    <MgSprite />
    <header class="mg-topbar mg-glass-1">
      <MgLogo variant="horizontal" :height="20" title="MGC GROUP" />
      <span class="mg-topbar__spacer" />
      <div class="mg-topbar__actions">
        <span class="mg-badge" data-testid="theme">{{ theme }} → {{ resolvedTheme }}</span>
        <button v-for="t in themes" :key="t" class="mg-btn mg-btn--sm" type="button" :data-testid="'theme-' + t" :aria-pressed="theme === t ? 'true' : 'false'" @click="setTheme(t)">
          {{ t }}
        </button>
        <button v-for="d in densities" :key="d" class="mg-btn mg-btn--sm" type="button" :aria-pressed="density === d ? 'true' : 'false'" @click="setDensity(d)">
          {{ d }}
        </button>
      </div>
    </header>

    <main class="grid">
      <aside class="mg-sidebar mg-glass-1" data-mg="sidebar" data-collapsed="false" style="height: 380px">
        <div class="mg-sidebar__head">
          <MgLogo class="mg-sidebar__logo" variant="horizontal" :height="18" />
          <MgLogo class="mg-sidebar__mark mg-logo--brand" variant="mark" :height="24" />
          <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" type="button" data-sidebar-toggle aria-label="Свернуть меню">
            <MgIcon name="panel-left" />
          </button>
        </div>
        <nav class="mg-sidebar__nav">
          <div class="mg-sidebar__group">
            <a class="mg-sidebar__item" href="#" aria-current="page"><MgIcon name="gauge" /><span class="mg-sidebar__text">Сводка</span></a>
            <a class="mg-sidebar__item" href="#"><MgIcon name="factory" /><span class="mg-sidebar__text">Линии</span></a>
          </div>
        </nav>
      </aside>

      <section class="mg-stack" style="gap: 16px">
        <div class="mg-row">
          <button class="mg-btn mg-btn--primary" type="button" data-testid="toast" @click="toast({ title: 'Готово', description: 'Тост из Vue 2.6', tone: 'ok' })">Показать тост</button>
          <button class="mg-btn" type="button" data-mg-open="#dlg">Открыть диалог</button>
          <button class="mg-btn" type="button" data-testid="extra" @click="showExtra = !showExtra">Динамический блок</button>
        </div>

        <!-- появляется после загрузки: кит подключит вкладки сам (autoInit) -->
        <div v-if="showExtra" data-mg="tabs" data-testid="dyn-tabs">
          <div class="mg-tabs" role="tablist" aria-label="Динамические вкладки">
            <button role="tab" type="button" aria-controls="p-1" aria-selected="true">Один</button>
            <button role="tab" type="button" aria-controls="p-2">Два</button>
          </div>
          <div id="p-1" class="mg-sub">Первая панель</div>
          <div id="p-2" class="mg-sub" hidden>Вторая панель</div>
        </div>

        <div class="mg-field" style="max-width: 320px">
          <label class="mg-label" for="area">Участок (v-model: {{ area }})</label>
          <MgSelect id="area" v-model="area" :options="areas" placeholder="Выберите участок" data-testid="select" />
          <button class="mg-btn mg-btn--sm" type="button" data-testid="area-asm" @click="area = 'asm'">Назначить «Сборка» из кода</button>
        </div>

        <div class="mg-field" style="max-width: 320px">
          <label class="mg-label" for="qty">Количество: {{ qty }}</label>
          <div class="mg-stepper" data-mg="stepper">
            <button class="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Меньше"><MgIcon name="minus" /></button>
            <input id="qty" v-model.number="qty" class="mg-input" type="number" min="0" max="99" data-testid="qty" />
            <button class="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Больше" data-testid="qty-plus"><MgIcon name="plus" /></button>
          </div>
        </div>

        <div class="mg-field" data-mg="textarea" style="max-width: 320px">
          <label class="mg-label" for="note">Комментарий</label>
          <textarea id="note" v-model="note" class="mg-input" maxlength="80" rows="2" />
          <div class="mg-field__foot"><span class="mg-hint">до 80 символов</span><span class="mg-counter" data-counter data-testid="counter" /></div>
        </div>

        <div class="mg-row">
          <div data-mg="menu" data-testid="menu" @mg:select="onMenu">
            <button class="mg-btn" type="button" data-menu-trigger aria-haspopup="menu">Действия <MgIcon name="chevron-down" /></button>
            <div class="mg-menu mg-glass-3" popover>
              <button class="mg-menu-item" role="menuitem" data-value="edit">Редактировать</button>
              <button class="mg-menu-item" role="menuitem" data-value="copy">Дублировать</button>
            </div>
          </div>
          <span class="mg-hint" data-testid="menu-result">Выбрано: {{ lastMenu || '—' }}</span>
        </div>

        <OptionsDemo />
      </section>
    </main>

    <dialog id="dlg" class="mg-dialog mg-glass-3" data-size="sm" aria-labelledby="dlg-t">
      <div class="mg-dialog__head"><h2 id="dlg-t" class="mg-dialog__title">Диалог во Vue 2.6</h2></div>
      <div class="mg-dialog__foot"><button class="mg-btn" type="button" data-mg-close>Закрыть</button></div>
    </dialog>
  </div>
</template>

<style>
.app { max-width: 960px; margin: 0 auto; padding: 16px; display: grid; gap: 16px; }
.grid { display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: start; }
</style>
