import { SPRITE } from '../sprite';

/** SVG-спрайт иконок. Подключается один раз, в корневом макете. */
export function MGSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute' }}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: SPRITE }}
    />
  );
}
