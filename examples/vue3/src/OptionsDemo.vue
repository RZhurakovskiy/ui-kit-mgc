<script lang="ts">
/* Options API: всё через this.$mg, который добавляет плагин. */
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'OptionsDemo',
  data() {
    return { clicks: 0 };
  },
  computed: {
    isDark(): boolean {
      return this.$mg.resolvedTheme === 'dark';
    },
  },
  methods: {
    flip() {
      this.$mg.setTheme(this.isDark ? 'light' : 'dark');
    },
    async notify() {
      this.clicks += 1;
      await this.$mg.toast({ title: 'Options API', description: `Нажатий: ${this.clicks}`, tone: 'info' });
    },
  },
});
</script>

<template>
  <div class="mg-card mg-glass-1" data-testid="options" style="padding: 16px; display: grid; gap: 12px">
    <b>Options API</b>
    <span class="mg-hint" data-testid="options-theme">Сейчас: {{ $mg.resolvedTheme }}, плотность {{ $mg.density }}, готово: {{ $mg.ready }}</span>
    <div class="mg-row">
      <button class="mg-btn" type="button" data-testid="options-flip" @click="flip">Сменить тему</button>
      <button class="mg-btn" type="button" data-testid="options-toast" @click="notify">Тост</button>
    </div>
  </div>
</template>
