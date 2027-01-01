/** Rules for the films made in studio/. No page code here, so they can be tested on their own. */
import { FILM } from '../constants/index.ts';

/**
 * Which panel of words the visitor is looking at. `tops` are the places of the panels on the screen.
 * A panel counts as soon as it has risen above the line. Around the line lies a small dead zone, so
 * that a finger that trembles does not send the camera back and forth.
 */
export function panelAt(tops: readonly number[], line: number, now: number, slack: number): number {
  let panel = now;
  while (panel < tops.length - 1 && tops[panel + 1]! < line) panel += 1;
  while (panel > 0 && tops[panel]! > line + slack) panel -= 1;
  return panel;
}

/** Normal speed for the last stop to go, and faster while the visitor is further ahead. */
export const speedFor = (stopsToGo: number) =>
  Math.min(FILM.fastest, Math.max(1, Math.abs(stopsToGo)));

/**
 * How many milliseconds a film has been showing the same moment. `gap` is the time since the screen was
 * last drawn. A long gap only means that the page was out of sight, so it never counts in full.
 */
export const standingFor = (before: number, moved: boolean, gap: number) =>
  moved ? 0 : before + Math.min(gap, FILM.gap);

/** The last stop that a film has reached. `stops` are in seconds. */
export const stopAt = (seconds: number, stops: readonly number[]) =>
  Math.max(0, stops.filter((stop) => seconds >= stop).length - 1);
