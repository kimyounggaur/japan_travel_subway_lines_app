import { h } from '../ui/dom.js';
export function show(root) {
  root.replaceChildren(h('div', { class: 'page' }, h('h1', {}, '일본 철도 노선도'), h('p', {}, h('a', { href: '#/map' }, '전국 실제 지도'))));
}
