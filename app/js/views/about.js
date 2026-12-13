import { h } from '../ui/dom.js';
export function show(root) { root.replaceChildren(h('div', { class: 'page' }, h('h1', {}, '안내·출처'))); }
