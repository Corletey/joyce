/**
 * Runs before anything is drawn, so it is small and waits for nothing. It is plain JavaScript because
 * the browser gets this file as it is. BaseLayout.astro hands it the numbers it needs.
 *
 * 1. At the start of a visit it puts up the arrival picture. arrival.ts takes it away again.
 * 2. It remembers buttons that are pressed before the scripts that answer them have arrived.
 * 3. It watches for scripts of ours that fail, and then shows a notice with other ways to reach us.
 */
{
  const { key, pause, stuck, files } = document.currentScript.dataset;
  const page = document.documentElement;

  try {
    const last = Number(localStorage.getItem(key));
    localStorage.setItem(key, String(Date.now()));
    if (Date.now() - last > Number(pause)) {
      page.classList.add('is-arriving');
      // Whatever goes wrong with the other scripts, the page is never hidden for longer than this.
      setTimeout(() => page.classList.remove('is-arriving'), Number(stuck));
    }
  } catch {
    // Without storage the picture would come up on every page, so it does not come up at all.
  }

  // On a slow connection a button can be seen before it works, and a press on it would be lost. So it
  // is held back and repeated later. Somebody who presses again because nothing happens wants one
  // bottle, not three, so each button counts once. A form with an address works without our scripts.
  const pressed = new Set();
  const hold = (event) => {
    const button = event.target.closest('button:not([action] *)');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    pressed.add(button);
  };
  addEventListener('click', hold, true);
  // The browser sends this when all our scripts have run or failed.
  addEventListener('DOMContentLoaded', () => {
    removeEventListener('click', hold, true);
    for (const button of pressed) button.click();
  });

  let warned = false;
  const warn = () => {
    const notice = document.querySelector('[data-trouble]');
    if (warned || !notice) return;
    warned = true;
    notice.hidden = false;
    notice
      .querySelector('[data-trouble-reload]')
      .addEventListener('click', () => location.reload());
    notice.querySelector('[data-trouble-close]').addEventListener('click', () => {
      notice.hidden = true;
    });
  };
  // Browser extensions run scripts in the page too. Only faults in our own files count.
  const ours = (text) => String(text ?? '').includes(files);

  // A file that does not arrive only tells its own element, so this has to listen on the way down.
  addEventListener(
    'error',
    ({ target, filename }) => {
      if (ours(filename) || (target instanceof HTMLScriptElement && ours(target.src))) warn();
    },
    true,
  );
  addEventListener('unhandledrejection', ({ reason }) => {
    if (ours(reason?.stack)) warn();
  });
}
