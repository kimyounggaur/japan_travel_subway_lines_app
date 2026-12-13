import { h } from '../ui/dom.js';
export function show(root) { root.replaceChildren(h('div', { class: 'page' }, h('h1', {}, '내 여행'))); }
export async function addStation() {}
export async function addRoute() {}
