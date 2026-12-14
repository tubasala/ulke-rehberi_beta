/**
 * Wraps a native <dialog>. showModal() gives the focus trap, the inert background and Escape
 * for free; this adds closing on a backdrop click and returning focus to the element that
 * opened it. The close button is a <button> inside <form method="dialog">, which closes the
 * dialog without JavaScript.
 * @param {HTMLDialogElement} dialog
 * @param {{ onClose?: () => void }} [options]
 */
export function createDialog(dialog, { onClose } = {}) {
  /** @type {HTMLElement|null} */
  let opener = null;

  // A click whose target is the <dialog> itself landed on the backdrop, outside the content box
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    onClose?.();
    opener?.focus();
    opener = null;
  });

  return {
    open() {
      opener = /** @type {HTMLElement|null} */ (document.activeElement);
      dialog.showModal();
    },
    close() { dialog.close(); }
  };
}
