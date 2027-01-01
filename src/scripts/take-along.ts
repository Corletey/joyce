import { readInvitation } from '../lib/invitation';

/** What keepInLink() has written into the address last. */
let kept = '';

/**
 * Keeps an invitation in the address of this page, in the part after the # sign, so that it is still there
 * after "back" and "reload". The links to the other pages for the same event, and to this page in the other
 * language, get it too. Without an invitation that part goes away.
 */
export function keepInLink(code: string) {
  kept = code;
  // The mark tells our own addresses from one that somebody has opened in this tab.
  history.replaceState('kept', '', code ? `#${code}` : location.pathname);
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-takes-names], a[hreflang]');
  for (const link of links) link.hash = code;
}

addEventListener('hashchange', () => {
  const isOpenedHere = history.state === null && readInvitation(location.hash.slice(1)) !== null;
  if (isOpenedHere) location.reload();
  // A link to a part of the page, such as "Back to top", has written its own name over ours.
  else keepInLink(kept);
});
