import { THEME_SCRIPT } from '../theme-script';

export { THEME_SCRIPT };

/** Выставляет тему и плотность до первой отрисовки. Кладётся в <head>, клиентский компонент не нужен. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
