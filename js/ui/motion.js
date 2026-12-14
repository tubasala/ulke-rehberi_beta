// Pause switch for moving content (WCAG 2.2.2 Pause, Stop, Hide). Starts paused when the
// visitor prefers reduced motion; pauses CSS animations through a class on <html> and the globe
// through its own API.

/**
 * @param {HTMLButtonElement} button Toggle with aria-pressed
 * @param {{ setPaused: (paused: boolean) => void }} [globe]
 */
export function mountMotionToggle(button, globe) {
  /** @param {boolean} paused */
  function apply(paused) {
    document.documentElement.classList.toggle('motion-paused', paused);
    button.setAttribute('aria-pressed', String(paused));
    globe?.setPaused(paused);
  }
  button.addEventListener('click', () => apply(button.getAttribute('aria-pressed') !== 'true'));
  apply(matchMedia('(prefers-reduced-motion: reduce)').matches);
}
