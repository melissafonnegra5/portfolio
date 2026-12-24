/**
 * Escape hides a hover or focus tooltip without moving the pointer or the
 * focus (WCAG 1.4.13); it comes back on the next hover or focus.
 * Spread on the button that owns the tooltip label.
 */
export const tooltipHandlers = {
  onKeyDown(event) {
    if (event.key === 'Escape') event.currentTarget.dataset.tip = 'off';
  },
  onBlur(event) {
    delete event.currentTarget.dataset.tip;
  },
  onMouseLeave(event) {
    delete event.currentTarget.dataset.tip;
  },
};
