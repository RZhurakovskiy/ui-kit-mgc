/**
 * Выставляет тему и плотность до первой отрисовки, чтобы не было вспышки.
 * Кладётся в <head>. Общий для React, Vue и обычного HTML.
 */
export const THEME_SCRIPT = `(function(){var r=document.documentElement,t='system',d=null;
try{t=localStorage.getItem('mg:theme')||'system';d=localStorage.getItem('mg:density');}catch(e){}
if(t!=='light'&&t!=='dark')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';
r.dataset.theme=t;if(d)r.dataset.density=d;})();`;
