import { loadMG } from './runtime/load';
import type { ToastOptions } from './types';

/**
 * Показывает уведомление. Можно вызывать откуда угодно в браузере: обработчик клика,
 * эффект, результат запроса. Поведение кита подгрузится при первом вызове.
 */
export async function toast(options: ToastOptions) {
  const MG = await loadMG();
  return MG.toast(options);
}

/**
 * Значение атрибута `data-mg-toast` с проверкой типов.
 * Позволяет показать уведомление по клику без обработчика:
 *
 *   <button data-mg-toast={toastAttr({ title: 'Готово', tone: 'ok' })}>Принять</button>
 */
export function toastAttr(options: ToastOptions): string {
  return JSON.stringify(options);
}
