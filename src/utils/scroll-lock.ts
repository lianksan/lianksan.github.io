/*
 * Оверлеи отключают прокрутку страницы (overflow: hidden на html). При обычных, не накладных
 * полосах прокрутки полоса от этого исчезает, страница становится шире, перестраивается
 * и скачет. В global.css место под полосу зарезервировано (scrollbar-gutter: stable).
 * Браузерам без scrollbar-gutter (Safari до 18.2) возвращаем ширину полосы отступом справа —
 * выставляем его до открытия оверлея, чтобы страница ни разу не перестроилась на другой ширине.
 *
 * Использование: lockScrollbar(); dialog.showModal(); при закрытии — releaseScrollbar().
 */

const root = () => document.documentElement;

export function lockScrollbar() {
  if (CSS.supports('scrollbar-gutter', 'stable')) return;
  const width = innerWidth - root().clientWidth;
  if (width > 0) root().style.paddingRight = `${width}px`;
}

export function releaseScrollbar() {
  root().style.paddingRight = '';
}
