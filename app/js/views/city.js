import { h } from '../ui/dom.js';
export function show(root) { root.replaceChildren(h('div', { class: 'page' }, h('h1', {}, '도시별 쉬운 노선도'), h('p', {}, '준비 중'))); }
