import { COPIED_MESSAGE_MS, site } from '../constants';
import { localPath } from '../i18n/languages';
import { pageLanguage, pageText as t } from '../i18n/page-text';
import { daysAfter, shopClock } from '../lib/hours';
import {
  guestPath,
  hostMessage,
  internationalNumber,
  problemsIn,
  readInvitation,
  tidy,
  writeInvitation,
  type EventKind,
  type Invitation,
} from '../lib/invitation';
import { whatsappUrl } from '../lib/whatsapp';
import { invitationCard } from './invitation-card';
import { keepInLink } from './take-along';

/** The page on which a host writes an invitation. */
const form = document.querySelector<HTMLFormElement>('[data-host]')!;
const writeCard = invitationCard(form.querySelector<HTMLElement>('[data-invitation]')!);
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
const rows = [...form.querySelectorAll('[data-line]')].map((row) => {
  const [time, what] = row.querySelectorAll('input');
  return { time: time!, what: what! };
});

/** The events are in Ghana, so the day there counts, wherever the host is. */
const today = shopClock(new Date(), site.timeZone).date;
/** For the preview, until the host chooses a day: a Saturday in three or four weeks. */
const someSaturday = daysAfter(today, 27 - new Date(today).getUTCDay());

const chosenKind = () => field('kind').value as EventKind;
/** The lines that most events of a kind have. */
const usualLines = (kind: EventKind) =>
  Object.entries(t.invitation.kinds[kind].programme).map(([time, what]) => ({ time, what }));
const typedLines = () =>
  rows.map(({ time, what }) => ({ time: time.value, what: tidy(what.value) }));
const used = (lines: Invitation['programme']) => lines.filter(({ time, what }) => time || what);

function typedInvitation(): Invitation {
  return {
    kind: chosenKind(),
    names: tidy(field('names').value),
    date: field('date').value,
    place: tidy(field('place').value),
    programme: used(typedLines()),
    // Something that cannot be a number has to be noticed, not left out.
    phone: internationalNumber(field('phone').value) ?? '?',
  };
}

const isPast = ({ date }: Invitation) => date < today;
const isReady = (invitation: Invitation) =>
  problemsIn(invitation).length === 0 && !isPast(invitation);

/** Shows what the guests will see. An example stands wherever the host has typed nothing yet. */
function preview() {
  const invitation = typedInvitation();
  const { names, place } = invitation;
  const hasDate = !problemsIn(invitation).includes('date');
  const { example } = t.invitation.kinds[invitation.kind];
  field('names').placeholder = example;
  writeCard({
    ...invitation,
    names: names || example,
    date: hasDate ? invitation.date : someSaturday,
    place: place || t.invitation.placeExample,
  });
}

function setLines(lines: Invitation['programme']) {
  for (const [index, { time, what }] of rows.entries()) {
    time.value = lines[index]?.time ?? '';
    what.value = lines[index]?.what ?? '';
  }
}

function remember() {
  const invitation = typedInvitation();
  keepInLink(isReady(invitation) ? writeInvitation(invitation) : '');
}

/** Points out every field that is not right yet, and goes to the first one. */
function showMistakes(invitation: Invitation) {
  const wrong = new Set<string>(problemsIn(invitation));
  if (isPast(invitation)) wrong.add('date');
  for (const note of form.querySelectorAll<HTMLElement>('[data-mistake]')) {
    note.hidden = !wrong.has(note.dataset.mistake!);
  }
  for (const name of ['names', 'date', 'place', 'phone']) {
    field(name).setAttribute('aria-invalid', String(wrong.has(name)));
  }
  for (const [index, line] of typedLines().entries()) {
    const isWrong = problemsIn({ ...invitation, programme: used([line]) }).includes('programme');
    rows[index]!.what.setAttribute('aria-invalid', String(isWrong));
  }
  form.querySelector<HTMLElement>('[aria-invalid=true]')?.focus();
}

const saved = readInvitation(location.hash.slice(1));
if (saved) {
  form.querySelector<HTMLInputElement>(`[value=${saved.kind}]`)!.checked = true;
  for (const name of ['names', 'date', 'place', 'phone'] as const) field(name).value = saved[name];
  setLines(saved.programme);
}
field('date').min = today;
let lastKind = chosenKind();

form.addEventListener('input', preview);
form.addEventListener('change', () => {
  const kind = chosenKind();
  // Lines that the host has changed stay as they are.
  const isUsual = JSON.stringify(used(typedLines())) === JSON.stringify(usualLines(lastKind));
  if (kind !== lastKind && isUsual) setLines(usualLines(kind));
  lastKind = kind;
  preview();
  remember();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const invitation = typedInvitation();
  showMistakes(invitation);
  if (!isReady(invitation)) return;
  const page = new URL(localPath(pageLanguage, guestPath(invitation.kind)), location.origin);
  page.hash = writeInvitation(invitation);
  // The Enter key has no button of its own. It means the first one.
  const button = (event.submitter ?? form.querySelector('[value=send]')) as HTMLButtonElement;
  if (button.value === 'see') {
    window.open(page, '_blank', 'noopener');
  } else if (button.value === 'copy') {
    try {
      await navigator.clipboard.writeText(page.href);
      button.textContent = t.invitation.copied;
      setTimeout(() => (button.textContent = t.invitation.copy), COPIED_MESSAGE_MS);
    } catch {
      // Some browsers inside other apps do not let a page copy. Then people can do it themselves.
      prompt(t.invitation.copy, page.href);
    }
  } else {
    window.open(whatsappUrl('', hostMessage(t, invitation, page.href)), '_blank', 'noopener');
  }
});

preview();
remember();
