/* MGC Glass: публичный вход кита.
 * Стили подключаются отдельно: import '<путь>/kit/styles/index.css'
 */
export { MGProvider, useMG, useTheme, useDensity } from './react/MGProvider';
export type { MGContextValue, MGProviderProps } from './react/MGProvider';
export { useMGInit } from './react/useMGInit';
export { useMGEvent } from './react/useMGEvent';
export { Icon } from './react/Icon';
export type { IconProps } from './react/Icon';
export { MGSprite } from './react/MGSprite';
export { Logo } from './react/Logo';
export type { LogoProps } from './react/Logo';
export { LOGO_VARIANTS, LOGO_MIN_HEIGHT, logoSvg } from './logo/logo';
export type { LogoVariant, LogoSvgOptions } from './logo/logo';
export { ThemeScript, THEME_SCRIPT } from './react/ThemeScript';
export { toast, toastAttr } from './toast';
export { loadMG } from './runtime/load';
export { getMGState, subscribeMG, startMG, getRuntime } from './state';
export type { MGState, MGStartOptions } from './state';
export type * from './types';
