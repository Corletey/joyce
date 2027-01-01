import { INVITATION, site } from '../constants';
import { pageText as t } from '../i18n/page-text';
import { shopClock } from '../lib/hours';
import { guestMessage, readInvitation, tidy } from '../lib/invitation';
import { whatsappUrl } from '../lib/whatsapp';
import { showInvitation } from './invitation-card';

/** The page that guests open. The invitation is in the part of the link after the # sign. */
const find = <T extends HTMLElement>(name: string) => document.querySelector<T>(name)!;
const card = find('[data-invitation]');
const form = find<HTMLFormElement>('[data-answer]');
const fewer = find<HTMLButtonElement>('[data-fewer]');
const more = find<HTMLButtonElement>('[data-more]');

const invitation = readInvitation(location.hash.slice(1));
if (invitation) showInvitation(card, invitation);
else find('[data-names]').textContent = t.invited.broken;
// The events are in Ghana, so the day there counts, wherever the guest is.
const isOver = invitation !== null && invitation.date < shopClock(new Date(), site.timeZone).date;
find('[data-broken]').hidden = invitation !== null;
find('[data-past]').hidden = !isOver;
form.hidden = invitation === null || isOver;
find('[data-choose-host]').hidden = Boolean(invitation?.phone);
// The same invitation in the other language.
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-same-invitation]')) {
  link.hash = location.hash;
}

let chairs = 1;
function setChairs(count: number) {
  chairs = Math.min(INVITATION.chairs, Math.max(1, count));
  find('[data-chairs]').textContent = String(chairs);
  for (const [index, chair] of document.querySelectorAll<HTMLElement>('[data-chair]').entries()) {
    chair.hidden = index >= chairs;
  }
  find('[value=yes]').textContent = t.invited.coming(chairs);
  find('[value=no]').textContent = t.invited.notComing(chairs);
  // Not "disabled": that would take the keyboard away from somebody who presses it.
  fewer.setAttribute('aria-disabled', String(chairs === 1));
  more.setAttribute('aria-disabled', String(chairs === INVITATION.chairs));
}

fewer.addEventListener('click', () => setChairs(chairs - 1));
more.addEventListener('click', () => setChairs(chairs + 1));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!invitation) return;
  // The Enter key has no button of its own. It means the first one.
  const button = event.submitter as HTMLButtonElement | null;
  const message = guestMessage(t, invitation, {
    isComing: button?.value !== 'no',
    chairs,
    name: tidy(String(new FormData(form).get('name') ?? '')),
  });
  window.open(whatsappUrl(invitation.phone, message), '_blank', 'noopener');
});

// Another link, opened in the same tab, changes only the part after the # sign. Start afresh then, so
// that nothing of the first invitation stays on the second.
addEventListener('hashchange', () => location.reload());
setChairs(1);
