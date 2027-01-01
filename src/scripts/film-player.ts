import { FILM } from '../constants';
import { speedFor, standingFor, stopAt } from '../lib/film';

const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } })
  .connection;

/** Cancels the films that are on their way, and every later one. */
const films = new AbortController();

/**
 * People who prefer less motion, save data or have a very slow connection keep the still pictures
 * and never download a film. After one film that does not play, nobody pays for another.
 */
export const filmsAllowed = () =>
  !films.signal.aborted &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !connection?.saveData &&
  !/2g/.test(connection?.effectiveType ?? '');

/** For a phone that does not play a film, such as one in low power mode. Lasts until the next page. */
export const giveUpFilms = () => films.abort();

const happens = (target: EventTarget, name: string) =>
  new Promise((done) => target.addEventListener(name, done, { once: true }));

/**
 * Fails when a film keeps us waiting. Some phones say that a film is ready and then never start it.
 * Without a limit, the shop would stay shut for their owners.
 */
const soon = (step: Promise<unknown>) =>
  Promise.race([
    step,
    new Promise((_, fail) => {
      setTimeout(() => fail(new Error('This film does not start.')), FILM.start);
    }),
  ]);

/** Resolves when a new picture of the film is on the screen, or after a while when nobody can tell. */
const nextPicture = (video: HTMLVideoElement) =>
  Promise.race([
    new Promise((done) => video.requestVideoFrameCallback?.(done)),
    new Promise((done) => setTimeout(done, FILM.patience)),
  ]);

/**
 * Downloads a whole film before it is used, so that it never stops half way to load. Computers get the
 * wide version and phones the tall one, as with the still pictures.
 */
export async function loadFilm(
  video: HTMLVideoElement,
  priority: RequestPriority = 'auto',
): Promise<void> {
  const { wide, tall } = video.dataset;
  const address = (matchMedia('(max-aspect-ratio: 1/1)').matches ? tall : wide)!;
  const response = await fetch(address, { priority, signal: films.signal });
  if (!response.ok) throw new Error(`Film request failed: ${response.status}`);
  video.src = URL.createObjectURL(await response.blob());
  await Promise.race([
    happens(video, 'loadedmetadata'),
    happens(video, 'error').then(() => Promise.reject(new Error('This film cannot be played.'))),
  ]);
}

/** Starts a film and waits until its first picture can be seen. Fails if it does not start. */
export async function startFilm(video: HTMLVideoElement): Promise<void> {
  const picture = nextPicture(video);
  await soon(video.play());
  await picture;
}

/**
 * The camera of one scene. It rests on a stop, where a sharp still picture is shown, and travels to
 * the next one as a film. It always plays a whole move at its own speed, because a film that hangs
 * between two pictures is a blur. Until the films are there, and for people who get none, the still
 * pictures fade into each other.
 */
export function createCamera(stage: HTMLElement) {
  const stills = [...stage.querySelectorAll<HTMLElement>('[data-still]')];
  const [ahead, back] = stage.querySelectorAll('video');
  const stops: number[] = JSON.parse(stage.dataset.stops!);
  const ready = new Set<HTMLVideoElement>();
  let at = 0;
  let goal = 0;
  let travelling = false;
  let leave!: () => void;
  /** Resolves when the camera leaves its first stop for the first time. */
  const left = new Promise<void>((done) => (leave = done));

  /** Puts a film over the still pictures, or takes it away. */
  const show = (film?: HTMLVideoElement) => {
    // Under a film the still pictures change places at once. Asking for a size makes the browser do it
    // now. Otherwise they would fade after the film has left, and the last scene would show through.
    if (!film) stage.getBoundingClientRect();
    for (const video of [ahead!, back!]) video.classList.toggle('is-on', video === film);
    stage.classList.toggle('is-filming', Boolean(film));
  };
  const inView = () => {
    const { top, bottom } = stage.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  };

  /** Puts a still picture on screen, and starts to load the ones next to it. */
  const rest = async (stop: number) => {
    stills.forEach((still, index) =>
      still.classList.toggle('is-near', Math.abs(index - stop) <= 1 || still.matches('.is-on')),
    );
    await stills[stop]!.querySelector('img')!
      .decode()
      .catch(() => undefined);
    // The visitor may have moved on while the picture was loading.
    if (stop === goal) stills.forEach((still, i) => still.classList.toggle('is-on', i === stop));
  };

  /** Plays from the stop where the camera is towards the goal, and returns the stop it reaches. */
  const play = async (video: HTMLVideoElement) => {
    const direction = video === ahead ? 1 : -1;
    // The second film runs from the last stop to the first.
    const times = direction > 0 ? stops : stops.map((stop) => video.duration - stop).reverse();
    const place = (stop: number) => (direction > 0 ? stop : stops.length - 1 - stop);
    if (Math.abs(video.currentTime - times[place(at)]!) > FILM.exact) {
      const found = happens(video, 'seeked');
      video.currentTime = times[place(at)]!;
      await soon(found);
    }
    await startFilm(video);
    show(video);
    let reached = at;
    let standing = 0;
    let drawn = performance.now();
    while (reached === at || (goal - reached) * direction > 0) {
      const left = (goal - reached) * direction;
      // When the visitor turns round half way, the move is finished quickly.
      video.playbackRate = left > 0 ? speedFor(left) : FILM.fastest;
      const moment = video.currentTime;
      const now = await new Promise<number>(requestAnimationFrame);
      // A phone may stop a film, for example when somebody calls. The scene must not hang there.
      standing = standingFor(standing, video.currentTime !== moment, now - drawn);
      drawn = now;
      if (standing > FILM.start) throw new Error('This film has been stopped.');
      reached = place(video.ended ? stops.length - 1 : stopAt(video.currentTime, times));
    }
    video.pause();
    return reached;
  };

  const travel = async () => {
    if (travelling || at === goal) return;
    travelling = true;
    stage.classList.add('is-travelling');
    while (at !== goal) {
      const video = goal > at ? ahead! : back!;
      try {
        at = ready.has(video) && filmsAllowed() && inView() ? await play(video) : goal;
      } catch {
        // For example a phone in low power mode, which refuses to play anything.
        video.pause();
        giveUpFilms();
        at = goal;
      }
      if (at === goal) await rest(at);
      // When the visitor has moved on by now, the film stays and the camera leaves again at once.
      if (at === goal) show();
    }
    travelling = false;
    stage.classList.remove('is-travelling');
  };

  // Pictures and words that the visitor scrolls to go first.
  const load = async (video: HTMLVideoElement) => {
    await loadFilm(video, 'low');
    ready.add(video);
  };

  void rest(0);
  return {
    /** Sends the camera to a stop. It may be called again at any time, also half way. */
    go(stop: number) {
      goal = stop;
      if (stop > 0) leave();
      void travel();
    },
    /** Loads the film. The one that runs backwards waits until there is a way back to go. */
    async load() {
      await load(ahead!);
      await left;
      await load(back!);
    },
  };
}
