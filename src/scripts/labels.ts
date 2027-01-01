import { PARTY } from '../constants';
import { pageText as t } from '../i18n/page-text';
import { readInvitation, tidy, writtenDay } from '../lib/invitation';
import {
  labelsFor,
  placesOnSheet,
  sheetName,
  SOUVENIRS,
  souvenirsFor,
  type LabelLook,
  type LabelShape,
} from '../lib/labels';
import { drawLabel, drawSheet, showOnBottle, type Label } from './label-art';
import { connectShelf } from './plan-shelf';
import { keepInLink } from './take-along';

/** The page on which a host makes labels. They are drawn here, and nothing is sent anywhere. */
const form = document.querySelector<HTMLFormElement>('[data-labels]')!;
const find = <T extends HTMLElement>(name: string) => form.querySelector<T>(name)!;
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
const make = find<HTMLButtonElement>('[data-make]');
const save = find<HTMLAnchorElement>('[data-save]');
const share = find<HTMLButtonElement>('[data-share]');
const status = find('[data-status]');
const fillShelf = connectShelf('souvenirs');

/** Dots per millimetre on the screen. Sharp on every phone, and quick to draw after every letter. */
const PREVIEW = 10;

function typedLabel(): Label {
  const date = field('date').value;
  return {
    shape: field('shape').value as LabelShape,
    look: field('look').value as LabelLook,
    names: tidy(field('names').value),
    day: date && writtenDay(date, t.formatLocale).whole,
    message: tidy(field('message').value),
  };
}

/** The label on the screen, in one piece of text. An old drawing must not replace a newer one. */
let shown = '';

async function preview() {
  const label = typedLabel();
  const now = JSON.stringify(label);
  if (now === shown) return;
  shown = now;
  // The finished sheet had other words on it.
  offer(null);
  const names = label.names || t.invitation.kinds.wedding.example;
  const drawn = await drawLabel({ ...label, names }, PREVIEW);
  const canvas = label.shape === 'band' ? showOnBottle(drawn, PREVIEW) : drawn;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', [label.message, names, label.day].filter(Boolean).join(', '));
  if (now !== shown) return;
  find('[data-preview]').dataset.preview = label.shape;
  find('[data-preview]').replaceChildren(canvas);
}

/** Counts the souvenirs, and tells how often to print the sheet. */
function count() {
  const typed = Math.round(Number(field('guests').value)) || 1;
  const guests = Math.min(PARTY.maxGuests, Math.max(1, typed));
  const souvenirs = souvenirsFor(guests, field('each').value === 'whole');
  const chosen = fillShelf(Object.fromEntries(SOUVENIRS.map(({ id }) => [id, souvenirs])));
  const shape = field('shape').value as LabelShape;
  const labels = labelsFor(souvenirs, shape, chosen);
  const fit = placesOnSheet(shape).length;
  find('[data-need]').textContent = t.labels.need(labels, fit, Math.ceil(labels / fit));
  return guests;
}

/** Shows the buttons for a finished sheet, or goes back to the one that makes it. */
function offer(sheet: File | null) {
  if (save.href) URL.revokeObjectURL(save.href);
  save.removeAttribute('href');
  make.hidden = sheet !== null;
  save.hidden = sheet === null;
  // Not every browser can pass a file on to another app.
  share.hidden = !sheet || !navigator.canShare?.({ files: [sheet] });
  status.textContent = sheet ? t.labels.ready : '';
  if (!sheet) return;
  save.href = URL.createObjectURL(sheet);
  save.download = sheet.name;
  share.onclick = () => navigator.share({ files: [sheet] }).catch(() => {});
  // The button that had the keyboard has just gone.
  save.focus();
}

form.addEventListener('input', () => {
  preview();
  count();
});
form.addEventListener('change', () => {
  field('guests').value = String(count());
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const label = typedLabel();
  const isMissing = label.names === '';
  find('[data-mistake=names]').hidden = !isMissing;
  field('names').setAttribute('aria-invalid', String(isMissing));
  if (isMissing) {
    field('names').focus();
    return;
  }
  status.textContent = t.labels.making;
  try {
    const sheet = await drawSheet(label);
    // Somebody who went on typing in the meantime would save a sheet with the old words on it.
    if (JSON.stringify(label) !== JSON.stringify(typedLabel())) return;
    offer(new File([sheet], sheetName(t.labels.file, label.names), { type: sheet.type }));
  } catch (error) {
    console.error(error);
    status.textContent = t.labels.failed;
  }
});

// A host who comes from the invitation finds the same names and the same day here.
const code = location.hash.slice(1);
const invitation = readInvitation(code);
if (invitation) {
  field('names').value = invitation.names;
  field('date').value = invitation.date;
}
keepInLink(invitation ? code : '');
preview();
count();
