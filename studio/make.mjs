/**
 * Makes every film and picture again, from nothing to the finished files in src/assets.
 *
 *   node studio/make.mjs <path to blender> [cpu | gpu | gpu-rays]
 *
 * This takes hours, so it can be stopped at any time and picks up where it left off. To redo one part,
 * delete its folder in studio/out first. studio/README.md explains the rest.
 */
import { spawnSync } from 'node:child_process';

const OUT = 'studio/out';
const [blender, device = 'cpu'] = process.argv.slice(2);
if (!blender) throw new Error('Say where Blender is: node studio/make.mjs <path to blender>');

/**
 * More samples and less noise give a cleaner picture and take longer. A film needs less care, because
 * every frame is seen so briefly. Still pictures stay on the screen for as long as somebody reads.
 */
const FILM = { samples: 12, noise: 0.05 };
const STILL = { samples: 24, noise: 0.03 };

/**
 * What to render: the shot, its frames, and the folder in which pack.mjs looks for them. The scale is
 * the size in per cent of 1920 by 1080 for computers, and of 1080 by 1920 for phones.
 */
const JOBS = [
  { folder: 'still-opening', shot: 'opening', frames: ['1', '33', '93'], ...STILL },
  { folder: 'still-dusk', shot: 'dusk', frames: ['33'], ...STILL, samples: 32 },
  { folder: 'still-wall', shot: 'wall', frames: ['1'], ...STILL },
  { folder: 'still-counter', shot: 'counter', frames: ['1', '31', '61', '91', '121'], ...STILL },
  { folder: 'opening', shot: 'opening', frames: ['1-93'], ...FILM, scale: { wide: 100, tall: 75 } },
  { folder: 'counter', shot: 'counter', frames: ['1-121'], ...FILM, scale: { wide: 75, tall: 75 } },
];
const CRATES = { folder: 'crate', shot: 'crate', frames: ['1-5'], samples: 40, noise: 0.05 };

function run(program, ...args) {
  const { status, error } = spawnSync(program, args.map(String), { stdio: 'inherit' });
  if (error) throw error;
  if (status !== 0) throw new Error(`Stopped with code ${status}: ${program} ${args.join(' ')}`);
}

function render({ folder, shot, frames, samples, noise, scale }, shape) {
  for (const part of frames) {
    run(
      blender,
      ...['--background', '--factory-startup', '--python-exit-code', 1],
      ...['--python', 'studio/render.py', '--'],
      ...['--shot', shot, '--shape', shape, '--frames', part],
      ...['--samples', samples, '--noise', noise, '--scale', scale?.[shape] ?? 100],
      ...['--device', device],
      ...['--art', `${OUT}/art`, '--out', `${OUT}/${folder}-${shape}`],
    );
  }
}

run(process.execPath, 'studio/art.mjs', `${OUT}/art`);
for (const shape of ['tall', 'wide']) for (const job of JOBS) render(job, shape);
render(CRATES, 'wide');
run(process.execPath, 'studio/pack.mjs', OUT, blender);
