import { describe, expect, it, vi } from 'vitest';
import { click, mg, mount } from '../helpers';

const toasts = () => document.querySelectorAll('.mg-toast');

describe('MG.toast', () => {
  it('показывает уведомление с тоном и ролью', async () => {
    const MG = await mg();
    MG.toast({ title: 'Готово', description: 'Заявка создана', tone: 'ok' });
    const t = document.querySelector('.mg-toast') as HTMLElement;
    expect(t.dataset.tone).toBe('ok');
    expect(t.getAttribute('role')).toBe('status');
    expect(t.textContent).toContain('Заявка создана');
  });

  it('у ошибки роль alert', async () => {
    const MG = await mg();
    MG.toast({ title: 'Авария', tone: 'err' });
    expect(document.querySelector('.mg-toast')?.getAttribute('role')).toBe('alert');
  });

  it('экранирует HTML в тексте', async () => {
    const MG = await mg();
    MG.toast({ title: '<img src=x onerror=alert(1)>' });
    expect(document.querySelector('.mg-toast img')).toBeNull();
  });

  it('два одинаковых вызова подряд дают одно уведомление', async () => {
    const MG = await mg();
    MG.toast({ title: 'Давление ниже нормы', tone: 'warn' });
    MG.toast({ title: 'Давление ниже нормы', tone: 'warn' });
    expect(toasts()).toHaveLength(1);
  });

  it('разные уведомления показываются оба', async () => {
    const MG = await mg();
    MG.toast({ title: 'Первое' });
    MG.toast({ title: 'Второе' });
    expect(toasts()).toHaveLength(2);
  });

  it('один клик по [data-mg-toast] даёт один тост', async () => {
    const host = await mount(`<button data-mg-toast='{"title":"Скопировано","tone":"info"}'>x</button>`);
    click(host.querySelector('button')!);
    expect(toasts()).toHaveLength(1);
  });

  it('повторная загрузка файлов рантайма не удваивает обработчики', async () => {
    const MG = await mg();
    vi.resetModules();
    await import('@/kit/runtime/core');
    await import('@/kit/runtime/components');
    expect(MG.loaded.components).toBe(true);
    const host = await mount(`<button data-mg-toast='{"title":"Один раз","tone":"ok"}'>x</button>`);
    click(host.querySelector('button')!);
    expect(toasts()).toHaveLength(1);
  });

  it('кнопка действия вызывает onClick', async () => {
    const MG = await mg();
    const onClick = vi.fn();
    MG.toast({ title: 'Отправлено', action: { label: 'Отменить', onClick } });
    click(document.querySelector('[data-act]')!);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
