import { SLIDER } from '../constants';

/** Category tabs and arrow buttons for the sliding rows of bottles on the home page. */
for (const slider of document.querySelectorAll<HTMLElement>('[data-slider]')) {
  const tabs = [...slider.querySelectorAll<HTMLElement>('[data-tab]')];
  const rows = [...slider.querySelectorAll<HTMLElement>('[data-row]')];
  const [back, next] = [...slider.querySelectorAll<HTMLButtonElement>('[data-move]')];
  const track = () => rows.find((row) => !row.hidden)!.querySelector<HTMLElement>('ul')!;

  const updateArrows = () => {
    const { scrollLeft, clientWidth, scrollWidth } = track();
    if (back) back.disabled = scrollLeft < SLIDER.edge;
    if (next) next.disabled = scrollLeft + clientWidth > scrollWidth - SLIDER.edge;
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      for (const other of tabs) other.setAttribute('aria-pressed', String(other === tab));
      for (const row of rows) row.hidden = row.dataset.row !== tab.dataset.tab;
      track().scrollLeft = 0;
      updateArrows();
    });
  }
  for (const button of [back, next]) {
    button?.addEventListener('click', () => {
      track().scrollBy({ left: track().clientWidth * SLIDER.step * Number(button.dataset.move) });
    });
  }
  for (const row of rows) row.querySelector('ul')?.addEventListener('scroll', updateArrows);
  addEventListener('resize', updateArrows);
  updateArrows();
}
