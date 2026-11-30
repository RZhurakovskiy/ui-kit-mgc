/* MGC Glass: публичный вход кита.
 * Стили подключаются отдельно: import '<путь>/kit/styles/index.css'
 */
export { MGProvider, useMG, useTheme, useDensity } from './react/MGProvider';
export type { MGContextValue, MGProviderProps } from './react/MGProvider';
export { useMGInit } from './react/useMGInit';
export { Icon } from './react/Icon';
export type { IconProps } from './react/Icon';
export { MGSprite } from './react/MGSprite';
export { ThemeScript, THEME_SCRIPT } from './react/ThemeScript';
export { toast, toastAttr } from './toast';
export { loadMG } from './runtime/load';
export type * from './types';
