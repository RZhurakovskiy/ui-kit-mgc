/* Единая точка входа реестра: порядок импортов = порядок страниц внутри группы. */
import { DOCS } from './registry';
import './start';
import './install';
import './components-actions-forms';
import './components-data';
import './components-nav-overlays';
import './blocks';
import './stubs';

export { DOCS };
export type { Page } from './registry';
