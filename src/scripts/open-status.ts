import { site } from '../constants';
import { pageText } from '../i18n/page-text';
import { openStatus } from '../lib/hours';

// Worked out in the browser because the pages are built once and served for days.
for (const element of document.querySelectorAll<HTMLElement>('[data-open-status]')) {
  const { open, text } = openStatus(new Date(), site.hours, site.timeZone, pageText.hours);
  element.textContent = text;
  element.classList.toggle('is-open', open);
  element.hidden = false;
}
